import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PaymentStatus } from "../common/domain";

export interface PaymentIntent {
  provider: string;
  providerRef: string;
  status: PaymentStatus;
  amount: number;
  checkoutUrl?: string;
  qrUrl?: string;
}

export interface PaymentProvider {
  createPaymentIntent(input: { bookingId: string; amount: number }): Promise<PaymentIntent>;
  registerWebhook(): Promise<Record<string, unknown>>;
  verifyCallback(payload: Record<string, unknown>): Promise<{ bookingId?: string; status: PaymentStatus; providerRef: string; provider: string; amount?: number }>;
  getStatus(providerRef: string): Promise<PaymentStatus>;
}

function normalizePaymentStatus(value: unknown): PaymentStatus {
  const status = String(value ?? "PENDING").toUpperCase();
  if (status === "PAID" || status === "SUCCESS" || status === "SUCCEEDED") return "PAID";
  if (status === "FAILED" || status === "ERROR") return "FAILED";
  if (status === "CANCELLED" || status === "CANCELED" || status === "EXPIRED") return "CANCELLED";
  if (status === "INITIATED") return "INITIATED";
  return "PENDING";
}

function parseCallbackStatus(value: unknown): PaymentStatus {
  const status = String(value ?? "").toUpperCase();
  if (status === "PAID" || status === "SUCCESS" || status === "SUCCEEDED") return "PAID";
  if (status === "PENDING") return "PENDING";
  if (status === "FAILED" || status === "ERROR") return "FAILED";
  if (status === "CANCELLED" || status === "CANCELED" || status === "EXPIRED") return "CANCELLED";
  if (status === "INITIATED") return "INITIATED";
  throw new BadRequestException("Invalid payment status");
}

export class MockApiPayProvider implements PaymentProvider {
  async createPaymentIntent(input: { bookingId: string; amount: number }): Promise<PaymentIntent> {
    const checkoutUrl = `/payment/result?bookingId=${encodeURIComponent(input.bookingId)}&status=pending`;
    return {
      provider: "mock-apipay",
      providerRef: `mock_${input.bookingId}`,
      status: "PENDING",
      amount: input.amount,
      checkoutUrl,
      qrUrl: demoQrUrl(checkoutUrl)
    };
  }

  async verifyCallback(
    _payload: Record<string, unknown>,
  ): Promise<{ bookingId?: string; status: PaymentStatus; providerRef: string; provider: string; amount?: number }> {
    throw new BadRequestException("Payment callbacks are disabled while PAYMENT_PROVIDER=mock-apipay");
  }

  async registerWebhook(): Promise<Record<string, unknown>> {
    return { provider: "mock-apipay", registered: false };
  }

  async getStatus(): Promise<PaymentStatus> {
    return "PENDING";
  }
}

export class ApiPayHttpProvider implements PaymentProvider {
  constructor(private readonly config: ConfigService) {}

  async createPaymentIntent(input: { bookingId: string; amount: number }): Promise<PaymentIntent> {
    const baseUrl = this.config.get<string>("APIPAY_BASE_URL") || "https://app.apipay.vn";
    const path = this.paymentRequestPath();
    const bankPublicId = this.required("APIPAY_BANK_PUBLIC_ID");
    const payload = {
      bankPublicId,
      amount: input.amount,
      content: input.bookingId,
      title: `Thanh toán đặt phòng ${input.bookingId}`,
      redirectUrl: this.redirectUrl(input.bookingId)
    };
    const body = JSON.stringify(payload);
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${this.credentials()}`
      },
      body
    });
    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (!response.ok) {
      throw new Error(this.describeApiPayError(response.status, data));
    }

    const result = this.unwrapData(data);
    const providerRef = String(result.paymentRequestId ?? result.providerRef ?? result.paymentId ?? result.id ?? input.bookingId);
    const checkoutUrl = this.firstString(
      result.payUrl,
      result.checkoutUrl,
      result.paymentUrl,
      result.url,
      result.shortUrl,
      result.paymentLink,
      result.paymentRequestUrl
    );
    const qrUrl = this.firstString(
      result.qrUrl,
      result.qrURL,
      result.qrCodeUrl,
      result.qrCodeURL,
      result.qrImageUrl,
      result.qrImage,
      result.qr,
      result.vietQrUrl,
      result.vietQRUrl
    );
    if (!checkoutUrl && !qrUrl) {
      throw new Error(`ApiPay did not return a payment URL or QR. Response keys: ${Object.keys(result).join(", ") || "none"}`);
    }

    return {
      provider: "apipay",
      providerRef,
      status: normalizePaymentStatus(result.status ?? data.status ?? "PENDING"),
      amount: input.amount,
      checkoutUrl,
      qrUrl
    };
  }

  async verifyCallback(payload: Record<string, unknown>) {
    const data = (payload.data && typeof payload.data === "object" ? payload.data : payload) as Record<string, unknown>;
    const paymentRequest = (data.paymentRequest && typeof data.paymentRequest === "object" ? data.paymentRequest : payload.paymentRequest) as Record<string, unknown> | undefined;
    const event = String(payload.event ?? "").toLowerCase();
    const type = String(data.type ?? "").toUpperCase();
    const rawStatus = data.status ?? payload.status ?? data.paymentRequestStatus ?? paymentRequest?.status;
    const status = event === "transaction.in" || type === "IN" ? "PAID" : parseCallbackStatus(rawStatus ?? "PENDING");
    const bookingId = this.extractBookingId(
      data.content,
      data.referenceCode,
      data.description,
      data.note,
      payload.bookingId,
      payload.orderId,
      payload.content,
      paymentRequest?.content,
      paymentRequest?.referenceCode
    );
    const providerRef = String(data.paymentRequestId ?? paymentRequest?.id ?? payload.providerRef ?? payload.paymentRequestId ?? payload.paymentId ?? payload.id ?? data.transactionId ?? bookingId ?? "").trim();
    if (!bookingId && !providerRef) throw new BadRequestException("ApiPay webhook is missing booking or payment reference");

    const rawAmount = Number(data.amount ?? data.transferAmount ?? data.transactionAmount ?? payload.amount);
    return {
      bookingId,
      status,
      providerRef,
      provider: "apipay",
      amount: Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : undefined
    };
  }

  async registerWebhook(): Promise<Record<string, unknown>> {
    const baseUrl = this.config.get<string>("APIPAY_BASE_URL") || "https://app.apipay.vn";
    const path = this.config.get<string>("APIPAY_WEBHOOK_CREATE_PATH") ?? "/v1/client/webhooks";
    const payload = {
      webhookUrl: this.required("APIPAY_CALLBACK_URL"),
      bankPublicId: this.required("APIPAY_BANK_PUBLIC_ID"),
      type: this.config.get<string>("APIPAY_WEBHOOK_TYPE") ?? "IN"
    };
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${this.credentials()}`
      },
      body: JSON.stringify(payload)
    });
    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (!response.ok) {
      throw new Error(String(data.message ?? data.error ?? `ApiPay webhook request failed with ${response.status}`));
    }
    return data;
  }

  async getStatus(): Promise<PaymentStatus> {
    return "PENDING";
  }

  private required(key: string) {
    const value = this.config.get<string>(key);
    if (!value) throw new Error(`${key} is required when PAYMENT_PROVIDER=apipay`);
    return value;
  }

  private unwrapData(data: Record<string, unknown>) {
    return data.data && typeof data.data === "object" ? data.data as Record<string, unknown> : data;
  }

  private firstString(...values: unknown[]) {
    for (const value of values) {
      const text = String(value ?? "").trim();
      if (text) return text;
    }
    return undefined;
  }

  private describeApiPayError(status: number, data: Record<string, unknown>) {
    const message = data.message ?? data.error ?? data.errors ?? data;
    return `ApiPay request failed with ${status}: ${JSON.stringify(message)}`;
  }

  private paymentRequestPath() {
    const configured = this.config.get<string>("APIPAY_CREATE_PAYMENT_PATH") ?? "/v1/client/payment-requests";
    return configured.replace(/\/create\/?$/, "");
  }

  private extractBookingId(...values: unknown[]) {
    for (const value of values) {
      const text = String(value ?? "").trim();
      const match = text.match(/bk-[a-zA-Z0-9-]+/);
      if (match?.[0]) return match[0];
    }
    return undefined;
  }

  private credentials() {
    const accessKey = this.required("APIPAY_ACCESS_KEY");
    const secretKey = this.required("APIPAY_SECRET_KEY");
    return Buffer.from(`${accessKey}:${secretKey}`, "utf8").toString("base64");
  }

  private redirectUrl(bookingId: string) {
    const fallback = "https://tayninhhomestay.id.vn/payment/result";
    const configured = this.config.get<string>("APIPAY_RETURN_URL") || this.config.get<string>("FRONTEND_URL") || fallback;
    const url = new URL(configured.endsWith("/payment/result") ? configured : `${configured.replace(/\/$/, "")}/payment/result`);
    url.searchParams.set("bookingId", bookingId);
    url.searchParams.set("status", "pending");
    return url.toString();
  }
}

function demoQrUrl(value: string) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(value)}`;
}

@Injectable()
export class PaymentProviderService implements PaymentProvider {
  private readonly provider: PaymentProvider;

  constructor(@Inject(ConfigService) config: ConfigService) {
    const configuredProvider = (config.get<string>("PAYMENT_PROVIDER") || "mock-apipay").trim();
    if (configuredProvider === "apipay") {
      this.provider = new ApiPayHttpProvider(config);
    } else if (configuredProvider === "mock-apipay") {
      this.provider = new MockApiPayProvider();
    } else {
      throw new Error(`PAYMENT_PROVIDER must be apipay or mock-apipay. Received: ${configuredProvider}`);
    }
  }

  createPaymentIntent(input: { bookingId: string; amount: number }) {
    return this.provider.createPaymentIntent(input);
  }

  registerWebhook() {
    return this.provider.registerWebhook();
  }

  verifyCallback(payload: Record<string, unknown>) {
    return this.provider.verifyCallback(payload);
  }

  getStatus(providerRef: string) {
    return this.provider.getStatus(providerRef);
  }
}
