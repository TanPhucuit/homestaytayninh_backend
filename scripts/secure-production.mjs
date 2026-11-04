#!/usr/bin/env node
// Locks down a Redis store that was seeded with demo data:
//   - removes every password hash (demo accounts share the password "demo123"),
//   - bans demo accounts and drops their sessions,
//   - makes sure one real administrator exists (Google login links to it by email).
//
// Dry run (default):  REDIS_URL=redis://... node scripts/secure-production.mjs --admin-email you@gmail.com
// Apply changes:      REDIS_URL=redis://... node scripts/secure-production.mjs --admin-email you@gmail.com --apply
import { randomUUID } from "node:crypto";
import Redis from "ioredis";

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] : undefined;
};

const apply = flag("apply");
const adminEmail = option("admin-email")?.trim().toLowerCase();
const adminName = option("admin-name")?.trim();
const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  console.error("REDIS_URL is required.");
  process.exit(1);
}
if (!adminEmail || !adminEmail.includes("@")) {
  console.error("--admin-email <email> is required: the Google account that will administer the site.");
  process.exit(1);
}

const isDemo = (user) => /(^|-)demo(-|$)/.test(user.id) || /demo/.test(user.email) || user.email.endsWith("@homestay.local");

const redis = new Redis(redisUrl, { maxRetriesPerRequest: 3 });
const getJson = async (key) => {
  const raw = await redis.get(key);
  return raw === null ? undefined : JSON.parse(raw);
};
const actions = [];
const act = async (description, run) => {
  actions.push(description);
  if (apply) await run();
};

try {
  const now = new Date().toISOString();
  const ids = await redis.smembers("idx:users");
  const users = (await Promise.all(ids.map((id) => getJson(`user:${id}`)))).filter(Boolean);
  const banned = new Set();

  for (const user of users) {
    const isAdminAccount = user.email === adminEmail;
    const next = { ...user };
    let changed = false;
    if (next.passwordHash) {
      delete next.passwordHash;
      changed = true;
    }
    if (isAdminAccount) {
      if (next.role !== "ADMIN" || next.banned) changed = true;
      next.role = "ADMIN";
      next.banned = false;
    } else if (isDemo(user) && !user.banned) {
      next.banned = true;
      banned.add(user.id);
      changed = true;
    }
    if (changed) {
      next.updatedAt = now;
      const what = [
        user.passwordHash ? "remove password" : null,
        isAdminAccount ? "set ADMIN, active" : null,
        banned.has(user.id) ? "ban (demo account)" : null
      ].filter(Boolean).join(", ");
      await act(`${user.email} (${user.role}): ${what}`, () => redis.set(`user:${user.id}`, JSON.stringify(next)));
    }
  }

  if (!users.some((user) => user.email === adminEmail)) {
    const admin = {
      id: `u-${randomUUID()}`,
      name: adminName || adminEmail.split("@")[0],
      email: adminEmail,
      role: "ADMIN",
      banned: false,
      authLinked: false,
      createdAt: now,
      updatedAt: now
    };
    await act(`create ADMIN ${adminEmail} (sign in with Google using this email)`, async () => {
      await redis.set(`user:${admin.id}`, JSON.stringify(admin));
      await redis.set(`user_email:${adminEmail}`, JSON.stringify(admin.id));
      await redis.sadd("idx:users", admin.id);
    });
  }

  let cursor = "0";
  let sessionCount = 0;
  do {
    const [nextCursor, keys] = await redis.scan(cursor, "MATCH", "session:*", "COUNT", 500);
    cursor = nextCursor;
    for (const key of keys) {
      const session = await getJson(key);
      if (session && banned.has(session.userId)) {
        sessionCount += 1;
        if (apply) await redis.del(key);
      }
    }
  } while (cursor !== "0");
  if (sessionCount) actions.push(`delete ${sessionCount} session(s) of banned demo accounts`);

  console.log(`${apply ? "Applied" : "Dry run, nothing written"} – ${users.length} users scanned`);
  for (const line of actions) console.log(`  • ${line}`);
  if (!actions.length) console.log("  • nothing to change");
  if (!apply && actions.length) console.log("\nRe-run with --apply to write these changes.");
} finally {
  redis.disconnect();
}
