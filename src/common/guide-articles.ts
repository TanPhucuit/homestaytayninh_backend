import type { Article } from "./domain";

// Long-form content for the travel guide ("Cẩm nang"). Plain text: blank lines separate paragraphs,
// a line starting with "## " is a section heading and lines starting with "- " form a list.

export const GUIDE_ARTICLE_CONTENT: Record<string, string> = {
  "art-demo-guide": `Tây Ninh không rộng, nhưng các điểm đáng đi lại nằm rải rác: núi ở phía bắc thành phố, Tòa Thánh ở Hòa Thành, hồ Dầu Tiếng chếch về phía đông và món ngon thì trải dọc quốc lộ 22. Hai ngày là vừa đủ để đi hết những điểm chính mà không phải chạy vội, miễn là bạn sắp xếp theo cụm và chọn chỗ ở hợp lý.

## Ngày 1: Núi Bà Đen và Tòa Thánh

Nên rời homestay từ khoảng 5 giờ 30 để lên núi lúc trời còn mát. Nếu đi cáp treo, bạn có thể lên thẳng đỉnh, ngắm tượng Phật Bà Tây Bổ Đà Sơn và biển mây vào những buổi sáng có sương. Nếu thích vận động, hãy leo bộ một đoạn đường đá từ chân núi lên chùa Bà, khoảng một đến hai tiếng tùy sức.

Gần trưa, quay về Hòa Thành để kịp xem buổi cúng 12 giờ tại Tòa Thánh Cao Đài. Khách tham quan được đứng trên hành lang tầng trên nhìn xuống, chỉ cần ăn mặc kín đáo và giữ yên lặng. Sau đó ăn trưa ở các quán quanh chợ Long Hoa, nghỉ ngơi một chút rồi buổi chiều ghé hồ Suối Đá hoặc dạo quanh khu Thạnh Tân ngắm hoàng hôn sau lưng núi.

## Ngày 2: Hồ Dầu Tiếng và đường về qua Trảng Bàng

Sáng hôm sau, chạy về phía hồ Dầu Tiếng. Mặt hồ rất rộng nên lúc sáng sớm gió nhẹ, nước phẳng và ánh sáng dịu, rất hợp để chụp ảnh hoặc chèo kayak nếu homestay có cho thuê. Trước khi trả phòng, đừng quên hỏi chủ nhà mua ít muối tôm và bánh tráng làm quà.

Trên đường về TP.HCM, dừng ở Trảng Bàng ăn bánh canh và bánh tráng phơi sương cuốn thịt luộc. Đây là bữa trưa đúng kiểu Tây Ninh và cũng là cách kết thúc chuyến đi nhẹ nhàng.

## Chọn chỗ ở thế nào cho tiện

- Muốn lên núi sớm: chọn homestay quanh chân núi Bà Đen hoặc Thạnh Tân.
- Đi nhóm đông, thích BBQ: chọn nhà vườn hoặc cabin ven hồ Dầu Tiếng.
- Đi gia đình có người lớn tuổi: ở gần trung tâm hoặc Hòa Thành để ít phải di chuyển xa.

Với lịch trình này, hai đêm ở hai nơi khác nhau sẽ giúp bạn đỡ phải quay đầu xe nhiều. Trên Homestay Tây Ninh, bạn có thể lọc theo khu vực và ngày ở để xem nơi nào còn phòng trước khi chốt kế hoạch.`,

  "art-demo-food": `Người ta hay nhớ Tây Ninh qua núi Bà và Tòa Thánh, nhưng nhiều khách quay lại chỉ vì một đĩa bánh tráng hay một tô bánh canh. Ẩm thực ở đây mộc mạc, ít cầu kỳ, phần lớn xoay quanh bánh tráng, thịt heo, bò tơ và vài loại rau rừng ăn kèm.

## Bánh tráng phơi sương Trảng Bàng

Bánh được nướng qua lửa rồi đem phơi dưới sương đêm, nên mềm, dẻo và hơi dai chứ không giòn như bánh tráng thường. Cách ăn phổ biến nhất là cuốn với thịt heo luộc, rau rừng, chấm mắm nêm pha thơm. Một mâm cuốn đủ cho cả nhóm ngồi ăn chậm rãi, vừa ăn vừa trò chuyện.

## Bánh canh Trảng Bàng

Sợi bánh canh làm từ bột gạo, nước dùng ninh từ xương heo nên ngọt thanh. Tô bánh canh thường đi kèm giò heo hoặc thịt đùi luộc thái mỏng. Bạn có thể gọi thêm một đĩa bánh tráng phơi sương để ăn kèm, nhiều quán phục vụ sẵn thành bộ.

## Bò tơ Tây Ninh

Bò tơ thịt mềm, ít mỡ, ngon nhất khi làm món luộc chấm mắm nêm, bò tơ nướng mỡ chài hoặc bò tơ xào lăn. Các quán bò tơ thường rộng, có chỗ cho nhóm đông nên hợp với bữa tối sau một ngày đi chơi.

## Muối tôm và những món mua về làm quà

Muối tôm Tây Ninh có màu cam đỏ, vị mặn cay và thơm tôm khô, chấm trái cây hay rắc lên bánh tráng trộn đều ngon. Ngoài muối tôm, bánh tráng các loại và mãng cầu Bà Đen vào mùa là những món dễ mang về.

## Sắp xếp lịch ăn trong chuyến đi

- Bữa sáng: bánh canh hoặc bánh tráng phơi sương cuốn thịt, ăn sớm trước khi khởi hành.
- Bữa trưa: các quán quanh chợ Long Hoa nếu bạn đang ở khu Tòa Thánh.
- Bữa tối: bò tơ cho nhóm đông, hoặc BBQ tại homestay nếu chỗ ở có sân vườn.

Nếu chưa biết ăn ở đâu, hãy hỏi chủ homestay. Người địa phương thường biết những quán ngon mà bản đồ trên điện thoại chưa có.`,

  "art-demo-ba-den": `Núi Bà Đen cao gần 1.000 mét, là ngọn núi cao nhất Nam Bộ, nên khi trời ẩm và nhiệt độ hạ vào sáng sớm, đỉnh núi dễ chìm trong mây. Muốn thấy cảnh đó, điều quan trọng nhất là chọn đúng giờ, đúng mùa và chuẩn bị để lên núi thật sớm.

## Khung giờ đẹp

Sáng sớm, từ lúc trời hửng sáng đến khoảng 8 giờ, là thời điểm có nhiều khả năng gặp biển mây nhất. Không khí lúc này mát, mây còn đọng trên các sườn núi và ánh nắng đầu ngày xuyên qua rất đẹp. Buổi chiều muộn lại là lúc ngắm hoàng hôn: mặt trời lặn xuống phía đồng bằng, cả vùng Tây Ninh nhuộm màu cam.

Giữa trưa thường nắng gắt, mây tan gần hết, chỉ hợp để tham quan chùa chiền và các công trình trên núi.

## Mùa nào dễ gặp mây

Những tháng chuyển mùa, đặc biệt sau những đêm mưa, độ ẩm cao giúp mây hình thành dày hơn. Mùa khô trời trong, ít mây nhưng tầm nhìn xa, đổi lại có thể thấy rõ hồ Dầu Tiếng và đồng ruộng phía dưới. Hãy xem dự báo thời tiết vài ngày trước và ưu tiên buổi sáng ngay sau một trận mưa đêm.

## Lên núi bằng cách nào

Cáp treo giúp lên đỉnh nhanh, phù hợp nếu bạn đi cùng trẻ nhỏ hoặc người lớn tuổi. Nếu muốn trải nghiệm hơn, có thể leo bộ theo đường bậc đá lên chùa Bà, hoặc đi theo các cung trekking qua thung lũng Ma Thiên Lãnh, nhưng nên có người quen đường dẫn đi.

## Chuẩn bị gì

- Áo khoác mỏng: trên đỉnh lúc sáng sớm lạnh hơn chân núi khá nhiều.
- Giày đế bám: đá trên núi dễ trơn khi có sương.
- Nước uống, đồ ăn nhẹ và sạc dự phòng cho điện thoại.
- Áo mưa gọn nhẹ, vì thời tiết trên núi đổi rất nhanh.

## Ở đâu để lên núi sớm

Chọn homestay quanh khu Thạnh Tân hoặc gần chân núi sẽ giúp bạn rút ngắn đường đi và ngủ thêm được một chút. Nhiều chủ nhà quen giờ mở cửa và có thể gợi ý thời điểm xuất phát hợp lý theo thời tiết hôm đó.`,

  "art-demo-dau-tieng": `Hồ Dầu Tiếng là hồ thủy lợi lớn nhất cả nước, mặt nước rộng đến mức nhiều đoạn nhìn như biển. Không khí quanh hồ thoáng, gió nhiều và ít xe cộ, nên rất hợp cho một chuyến cuối tuần với nhóm bạn hoặc gia đình muốn tránh ồn ào thành phố.

## Ngày 1: Nhận phòng, BBQ và hoàng hôn

Nên đến vào đầu giờ chiều để kịp nhận phòng và nghỉ ngơi. Các cabin, nhà vườn ven hồ thường có sân rộng, bạn có thể đặt trước bếp nướng và nguyên liệu với chủ nhà để khỏi phải mang theo nhiều đồ.

Khoảng 17 giờ, ra bờ hồ ngắm hoàng hôn. Mặt trời lặn xuống phía mặt nước, gió thổi mát và trời chuyển dần từ vàng sang tím. Đây là lúc đẹp nhất để chụp ảnh nhóm. Tối về, nhóm lửa BBQ, nướng thịt, bắp và hải sản rồi ngồi trò chuyện dưới trời sao. Vùng hồ ít ánh đèn nên những đêm quang mây có thể thấy rất nhiều sao.

## Ngày 2: Bình minh, kayak và cung đường ven hồ

Sáng sớm, mặt hồ yên và phẳng như gương. Nếu homestay có kayak hoặc thuyền SUP, đây là thời điểm lý tưởng để chèo một vòng gần bờ. Người chưa quen chèo nên mặc áo phao và không đi quá xa.

Sau bữa sáng, chạy xe dọc đường ven hồ, ghé đập chính để nhìn toàn cảnh mặt nước, hoặc dừng ở các bãi cỏ thoáng để chụp ảnh. Trả phòng vào buổi trưa rồi ghé Trảng Bàng ăn bánh canh trên đường về.

## Những điều cần lưu ý

- Gió ven hồ khá mạnh, nên mang áo khoác và cố định lều hoặc dù che cẩn thận.
- Không tắm ở những khu vực không có người trông coi, mực nước hồ thay đổi theo mùa.
- Mang theo thuốc chống muỗi, nhất là khi ngồi ngoài trời buổi tối.
- Gom rác sau khi BBQ, giữ bờ hồ sạch cho những người đến sau.

## Đặt chỗ ở

Cuối tuần và dịp lễ, các cabin ven hồ thường kín sớm. Hãy đặt trước ít nhất một tuần, chọn loại phòng theo số người và thêm dịch vụ BBQ ngay khi đặt để chủ nhà kịp chuẩn bị.`,

  "art-demo-toa-thanh": `Tòa Thánh Tây Ninh ở Hòa Thành là trung tâm của đạo Cao Đài và là một trong những công trình tôn giáo độc đáo nhất Việt Nam. Kiến trúc pha trộn nhiều phong cách, màu sắc rực rỡ, mái vòm và những cột rồng uốn lượn khiến du khách lần đầu đến thường đứng ngắm rất lâu.

## Giờ hành lễ

Mỗi ngày có bốn thời cúng vào 6 giờ, 12 giờ, 18 giờ và nửa đêm. Buổi 12 giờ trưa là thời điểm thuận tiện nhất cho khách tham quan: các chức sắc và tín đồ trong trang phục trắng, xanh, đỏ, vàng xếp hàng tiến vào điện thờ, kèm tiếng nhạc lễ, tạo nên cảnh tượng rất trang nghiêm.

Nên đến trước khoảng 30 phút để đi dạo quanh khuôn viên và tìm chỗ đứng trên hành lang tầng trên, nơi khách được phép quan sát buổi lễ.

## Trang phục và cách ứng xử

- Mặc quần dài hoặc váy qua gối, áo có tay, tránh đồ quá ngắn hoặc hở vai.
- Cởi giày dép khi vào bên trong điện thờ theo hướng dẫn.
- Giữ yên lặng, không đi lại hay nói chuyện lớn trong lúc hành lễ.
- Hạn chế dùng đèn flash, và không chụp cận mặt tín đồ khi chưa được đồng ý.

## Lịch trình nửa ngày gợi ý

Buổi sáng đi dạo khuôn viên Tòa Thánh, ngắm kiến trúc bên ngoài khi nắng còn dịu. Gần trưa vào xem buổi lễ 12 giờ. Sau đó ghé chợ Long Hoa gần đó để ăn trưa và mua chút đặc sản như bánh tráng, muối tôm.

Nếu còn thời gian, buổi chiều có thể đi tiếp lên núi Bà Đen, cách khoảng 15 km, để kết hợp ngắm hoàng hôn.

## Kết hợp với món ngon

Quanh khu Hòa Thành có nhiều quán cơm chay vì đây là vùng có nhiều tín đồ ăn chay, rất đáng thử. Nếu muốn ăn mặn, bánh canh Trảng Bàng hoặc bò tơ là lựa chọn quen thuộc. Ở homestay gần Hòa Thành sẽ giúp bạn chủ động hơn, có thể nghỉ trưa rồi mới đi tiếp.`,

  "art-mock-banh-canh": `Bánh canh Trảng Bàng là món mà gần như ai đi Tây Ninh cũng ăn ít nhất một lần. Món ăn này giản dị, nhưng để ngon thì cần đúng sợi bánh, đúng nước dùng và đúng cách ăn kèm.

## Điều làm nên vị riêng

Sợi bánh canh làm từ bột gạo, được cán và cắt tay nên mềm, hơi dai mà không bở. Nước dùng ninh từ xương heo trong nhiều giờ, trong và ngọt tự nhiên, ít khi dùng nhiều gia vị. Thịt ăn kèm thường là giò heo hoặc thịt đùi luộc vừa chín tới, thái mỏng.

Điểm đặc biệt là đĩa rau ăn kèm: ngoài giá và rau thơm còn có nhiều loại rau rừng, đọt non với vị chát nhẹ, ăn cùng nước dùng rất hợp.

## Ăn cho đúng kiểu

Người địa phương hay gọi thêm một phần bánh tráng phơi sương cuốn thịt luộc để ăn song song với tô bánh canh. Chấm cuốn với mắm nêm, ăn xen kẽ với bánh canh nóng là trọn vẹn một bữa Trảng Bàng.

Nếu không ăn được mắm nêm, có thể xin nước mắm chua ngọt. Đừng quên nặn chút chanh và thêm ớt vào tô nếu bạn thích vị đậm.

## Tìm quán ở đâu

Các quán bánh canh tập trung dọc quốc lộ 22 đoạn qua Trảng Bàng và Gò Dầu. Quán thường mở từ sáng sớm, nhiều nơi bán đến tối. Buổi sáng là lúc nước dùng ngon nhất và thịt vừa luộc xong.

Mẹo nhỏ là chọn quán có nhiều người địa phương ngồi ăn, không nhất thiết phải là quán to nhất. Hỏi chủ homestay cũng là cách nhanh nhất để biết quán quen.

## Kết hợp vào lịch trình

Trảng Bàng nằm trên đường từ TP.HCM lên Tây Ninh, nên rất tiện để dừng ăn sáng lúc đi hoặc ăn trưa lúc về. Nếu ở homestay khu Trảng Bàng, Gò Dầu, bạn có thể ăn bánh canh ngay buổi sáng trước khi đi tiếp lên núi Bà Đen hoặc Tòa Thánh.`,

  "art-mock-lo-go": `Vườn quốc gia Lò Gò - Xa Mát nằm ở vùng Tân Biên, sát biên giới Campuchia, là khu rừng khô đặc trưng còn khá nguyên sơ của miền Đông Nam Bộ. Nơi đây có rừng khộp, rừng bán thường xanh, đồng cỏ và những trảng ngập nước theo mùa, là nơi sinh sống của nhiều loài chim và thú nhỏ.

## Nên đi vào mùa nào

Mùa khô, khoảng từ tháng 12 đến tháng 4, là thời điểm dễ đi nhất. Đường mòn khô ráo, cây rụng bớt lá nên tầm nhìn thoáng hơn, chim cũng hay tụ về các vũng nước còn sót lại. Mùa mưa rừng xanh mướt và đẹp, nhưng đường lầy và nhiều muỗi, chỉ nên đi nếu đã có kinh nghiệm.

## Một ngày trong rừng

Nên có mặt từ sáng sớm, khi chim hoạt động nhiều nhất. Đăng ký với ban quản lý vườn để được bố trí hướng dẫn viên, rồi đi bộ theo các tuyến đường mòn quanh khu trung tâm. Người mê chụp ảnh chim nên mang ống kính tele và giữ yên lặng tối đa.

Buổi trưa nghỉ ngơi ở khu dịch vụ, tránh nắng gắt. Chiều muộn có thể đi tiếp một tuyến ngắn hoặc ra các trảng cỏ ngắm hoàng hôn trên rừng khộp.

## Mang theo gì

- Quần áo dài tay màu trung tính, giày đi bộ cổ cao.
- Thuốc chống côn trùng, nón rộng vành và kem chống nắng.
- Nước uống đủ cho cả ngày, đồ ăn nhẹ, túi đựng rác mang ra ngoài.
- Ống nhòm hoặc máy ảnh nếu muốn quan sát chim.

## Những quy định cần nhớ

Không tự ý đi vào khu vực chưa được hướng dẫn, không hái cây, không bắt động vật và không đốt lửa trong rừng. Khu vườn giáp biên giới, nên luôn mang theo giấy tờ tùy thân và đi theo tuyến đã đăng ký.

## Nghỉ đêm gần rừng

Đường từ trung tâm Tây Ninh đến vườn khá xa, vì vậy ở lại một đêm tại các homestay hoặc khu lều gần cửa rừng sẽ giúp bạn xuất phát sớm hơn hẳn. Tối đến, không gian rất yên tĩnh, chỉ còn tiếng côn trùng, một trải nghiệm khó tìm ở thành phố.`,

  "art-mock-suoi-da": `Nếu đã quen với những điểm đông khách quanh núi Bà Đen, hồ Suối Đá ở khu vực Dương Minh Châu là một lựa chọn yên tĩnh hơn để ngắm hoàng hôn. Hồ không quá lớn, xung quanh là ruộng, rẫy và những hàng cây, chiều xuống chỉ còn tiếng gió và vài người dân đi làm về.

## Thời điểm đẹp

Mùa khô trời trong nên hoàng hôn thường rõ và rực hơn. Hãy có mặt trước giờ mặt trời lặn chừng 45 phút để chọn chỗ đứng, xem ánh sáng chuyển dần từ vàng sang cam rồi tím. Những hôm có mây mỏng ở chân trời, cả mặt hồ phản chiếu màu trời rất đẹp.

Vào mùa mưa, nên theo dõi thời tiết vì cơn mưa chiều có thể kéo đến nhanh. Bù lại, sau mưa không khí rất trong và cây cối xanh hơn hẳn.

## Cung đường ven hồ

Đường quanh hồ phần lớn là đường làng, xe máy đi thoải mái, ô tô nên chạy chậm. Dọc đường có nhiều bãi cỏ, bờ đất cao để dừng chụp ảnh. Nếu đi cùng nhóm bạn, có thể mang theo thảm, nước uống và ít đồ ăn nhẹ để ngồi đợi hoàng hôn.

## Kết hợp với núi Bà Đen

Hồ Suối Đá và núi Bà Đen không cách nhau quá xa, nên một lịch trình hợp lý là: sáng sớm lên núi săn mây, trưa về homestay nghỉ ngơi, chiều chạy ra hồ ngắm hoàng hôn. Như vậy bạn tránh được nắng gắt giữa trưa mà vẫn trọn vẹn cả hai cảnh đẹp trong một ngày.

## Lưu ý nhỏ

- Mang đèn pin hoặc bật đèn xe khi về, vì đường ven hồ ít đèn sau khi trời tối.
- Không xả rác và hạn chế mở nhạc lớn, giữ không gian yên bình cho người dân quanh hồ.
- Không xuống nước ở những đoạn bờ dốc hoặc không rõ độ sâu.

Ở các homestay khu Dương Minh Châu hoặc gần chân núi sẽ giúp bạn chủ động giờ giấc, không cần lo về đường xa sau khi trời tối.`,

  "art-mock-banh-trang": `Đặc sản nổi tiếng nhất của Trảng Bàng có một cái tên rất nên thơ: bánh tráng phơi sương. Đằng sau chiếc bánh mềm dẻo ấy là một quy trình làm tay kéo dài từ chiều hôm trước đến sáng hôm sau, và kinh nghiệm được truyền qua nhiều thế hệ.

## Từ bột gạo đến lò tráng

Gạo được ngâm, xay thành bột nước rồi tráng thành từng lớp mỏng trên nồi hấp. Bánh được phơi khô dưới nắng như bánh tráng thường. Điểm khác biệt nằm ở bước sau: người làm nướng bánh trên than hồng cho phồng nhẹ và có mùi thơm.

## Bước phơi sương

Sau khi nướng, bánh được đem ra phơi dưới sương đêm hoặc sương sớm. Hơi ẩm trong sương làm bánh mềm lại, dẻo và có độ dai rất riêng mà không cần nhúng nước. Người làm phải canh thời tiết và thời gian thật khéo: phơi quá lâu bánh bị ướt, phơi chưa đủ thì bánh còn cứng.

Vì phụ thuộc vào sương và thời tiết, mỗi mẻ bánh ngon là kết quả của cả kinh nghiệm lẫn sự kiên nhẫn. Đó cũng là lý do bánh tráng phơi sương Trảng Bàng khó làm giống ở nơi khác.

## Ăn bánh tráng phơi sương thế nào

Cách ăn kinh điển là cuốn với thịt heo luộc, thêm rau rừng, dưa leo, chuối chát rồi chấm mắm nêm. Một số quán còn có thêm chả, nem hoặc tôm để cuốn chung. Ăn kèm một tô bánh canh nóng sẽ thành bữa trưa đầy đủ.

## Mua về làm quà

- Chọn bánh có màu trắng ngà, mặt bánh mềm, không bị khô cứng ở mép.
- Bảo quản trong túi kín, để nơi thoáng mát và dùng trong vài ngày.
- Nếu đi xa, có thể mua bánh tráng nướng chưa phơi sương, về nhà phun chút nước cho mềm.

## Ghé thăm làng nghề

Một số hộ ở Trảng Bàng sẵn lòng cho khách xem quy trình làm bánh nếu đến đúng giờ. Bạn có thể hỏi chủ homestay để được giới thiệu, nhớ ghé vào buổi sáng sớm, lúc người làm đang thu bánh sau một đêm phơi sương.`,

  "art-mock-ho-dau-tieng": `Cắm trại ven hồ Dầu Tiếng ngày càng được nhiều nhóm bạn trẻ yêu thích: mặt hồ rộng, gió mát, trời đêm nhiều sao và chỉ cách TP.HCM vài giờ chạy xe. Tuy vậy, để có một đêm cắm trại dễ chịu thì cần chuẩn bị kỹ hơn một chuyến ở homestay thông thường.

## Chọn chỗ cắm trại

Nên chọn những khu cắm trại có chủ quản lý hoặc homestay có khu lều riêng. Ở đó thường có nhà vệ sinh, nước sạch, điện và người hỗ trợ khi cần. Tự cắm trại ở bãi trống tuy tự do nhưng thiếu tiện nghi và khó đảm bảo an toàn, nhất là khi đi nhóm có người lần đầu cắm trại.

## Danh sách đồ cần mang

- Lều chống nước, cọc lều chắc chắn và dây néo, vì gió ven hồ khá mạnh.
- Túi ngủ hoặc chăn mỏng, đêm ven hồ có thể lạnh hơn bạn nghĩ.
- Đèn pin, đèn treo lều, sạc dự phòng.
- Thuốc chống muỗi, kem chống nắng, nón rộng vành.
- Bếp gas mini, bộ dụng cụ nấu ăn, nước uống và đá lạnh.
- Túi đựng rác để gom toàn bộ rác mang về.

Nếu không có sẵn dụng cụ, nhiều khu cắm trại cho thuê trọn gói lều, bếp nướng và ghế xếp. Hỏi trước khi đặt chỗ để biết những gì đã được chuẩn bị.

## Thời tiết và an toàn

Mùa khô từ tháng 12 đến tháng 4 là lúc đẹp nhất để cắm trại vì ít mưa. Mùa mưa vẫn có thể đi, nhưng cần lều tốt và theo dõi dự báo, tránh dựng lều ở chỗ trũng.

Không bơi ra xa bờ, đặc biệt là vào buổi tối hoặc khi đã uống rượu bia. Dập tắt hoàn toàn lửa trại trước khi đi ngủ và không đốt lửa gần cỏ khô.

## Một đêm cắm trại trọn vẹn

Đến nơi vào buổi chiều để dựng lều khi trời còn sáng. Ngắm hoàng hôn, nướng BBQ, rồi tắt bớt đèn để ngắm sao. Sáng hôm sau dậy sớm xem bình minh trên mặt hồ, ăn sáng nhẹ, thu dọn sạch sẽ rồi lên đường.

Nếu nhóm có người không quen ngủ lều, có thể chọn homestay có cả cabin và khu lều, vừa có trải nghiệm cắm trại vừa có chỗ nghỉ thoải mái.`,
};

type GuideArticle = Omit<Article, "status"> & { daysAgo: number };

export const NEW_GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: "art-guide-mua-nao",
    authorId: "u-content-staff-demo",
    title: "Đi Tây Ninh mùa nào đẹp nhất?",
    slug: "di-tay-ninh-mua-nao-dep",
    imageUrl: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Mùa khô trời trong để leo núi, mùa mưa xanh mát và rẻ hơn, còn tháng Giêng là mùa lễ hội.",
    daysAgo: 2,
    content: `Tây Ninh có khí hậu nhiệt đới với hai mùa rõ rệt, nên câu hỏi "đi lúc nào" thật ra phụ thuộc vào việc bạn muốn làm gì: leo núi, săn mây, cắm trại hay đi lễ hội.

## Mùa khô: từ tháng 12 đến tháng 4

Đây là thời điểm được nhiều người chọn nhất. Trời ít mưa, đường khô ráo, rất hợp để leo núi Bà Đen, cắm trại ven hồ Dầu Tiếng hay đi bộ trong rừng Lò Gò - Xa Mát. Hoàng hôn mùa khô thường rực rỡ, tầm nhìn từ đỉnh núi xa và rõ.

Bù lại, buổi trưa khá nắng và nóng, nhất là tháng 3 và tháng 4. Hãy dồn các hoạt động ngoài trời vào sáng sớm và chiều muộn.

## Mùa mưa: từ tháng 5 đến tháng 11

Mưa thường đến nhanh vào buổi chiều rồi tạnh, ít khi mưa dầm cả ngày. Cây cối xanh mướt, không khí mát hơn và giá phòng homestay ngày thường cũng dễ chịu hơn. Sau những cơn mưa đêm, sáng sớm trên núi Bà Đen rất dễ gặp biển mây.

Nếu đi mùa này, hãy mang áo mưa, giày chống trơn và ưu tiên những homestay có không gian trong nhà thoải mái để nghỉ khi trời mưa.

## Tháng Giêng: mùa lễ hội núi Bà

Sau Tết Nguyên đán là mùa lễ hội Xuân núi Bà Đen, hàng nghìn người hành hương về núi. Không khí rất nhộn nhịp và đáng trải nghiệm, nhưng đông người, xếp hàng lâu và phòng nghỉ kín sớm. Nếu đi dịp này, hãy đặt chỗ trước vài tuần và lên núi thật sớm.

## Gợi ý theo nhu cầu

- Muốn săn mây: những tháng chuyển mùa hoặc mùa mưa, sáng sớm sau mưa đêm.
- Muốn cắm trại, leo núi: giữa mùa khô, khoảng tháng 12 đến tháng 2 khi trời còn mát.
- Muốn yên tĩnh, tiết kiệm: ngày thường trong mùa mưa.
- Muốn không khí lễ hội: tháng Giêng âm lịch.

Dù đi mùa nào, chỉ cần chọn đúng giờ trong ngày và chuẩn bị đồ phù hợp, Tây Ninh đều có những khoảnh khắc đẹp riêng.`,
  },
  {
    id: "art-guide-hanh-ly",
    authorId: "u-staff-demo",
    title: "Chuẩn bị hành lý cho chuyến homestay Tây Ninh",
    slug: "chuan-bi-hanh-ly-homestay-tay-ninh",
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Một chiếc ba lô gọn cho hai ngày leo núi, đi chùa và ngủ ven hồ: mang gì, bỏ gì.",
    daysAgo: 4,
    content: `Một chuyến Tây Ninh điển hình gồm cả leo núi, đi chùa và nghỉ ở homestay vùng quê, nên hành lý cần vừa gọn vừa đủ cho nhiều hoàn cảnh. Dưới đây là danh sách mà nhiều khách quen đã rút ra sau vài lần đi.

## Quần áo

Chọn đồ thoáng mát, dễ khô cho ban ngày. Mang ít nhất một bộ lịch sự, kín đáo để vào Tòa Thánh hoặc các chùa trên núi Bà Đen. Một chiếc áo khoác mỏng là món không thể thiếu, vì sáng sớm trên đỉnh núi và đêm ven hồ đều lạnh hơn bạn nghĩ.

- Áo thun, quần dài thoáng khí cho ngày leo núi.
- Một bộ đồ lịch sự để đi lễ, tham quan Tòa Thánh.
- Áo khoác mỏng, áo mưa gọn nhẹ.
- Đồ ngủ và một bộ dự phòng nếu đi kayak hoặc cắm trại.

## Giày dép

Giày thể thao đế bám là lựa chọn tốt nhất cho núi Bà Đen. Mang thêm một đôi dép để đi lại ở homestay và dễ tháo ra khi vào nơi thờ tự.

## Đồ dùng cá nhân

- Kem chống nắng, nón rộng vành, kính râm.
- Thuốc chống muỗi, đặc biệt nếu ở gần hồ hoặc rừng.
- Thuốc cá nhân, băng dán cá nhân, dầu gió.
- Sạc dự phòng, dây sạc, đèn pin nhỏ.

Phần lớn homestay đã có khăn tắm, dầu gội và sữa tắm, nhưng bạn nên kiểm tra phần tiện ích trong trang chi tiết trước khi đi để khỏi mang trùng.

## Giấy tờ và thanh toán

Mang theo căn cước công dân để làm thủ tục nhận phòng. Nhiều nơi ở Tây Ninh hỗ trợ chuyển khoản qua mã QR, nhưng vẫn nên mang một ít tiền mặt cho các quán ăn nhỏ, gửi xe hoặc mua đặc sản ở chợ.

## Những thứ nên để ở nhà

Đồ trang sức đắt tiền, quá nhiều bộ quần áo và các thiết bị cồng kềnh thường không cần thiết. Một chiếc ba lô 25 đến 30 lít là đủ cho chuyến hai ngày, giúp bạn di chuyển thoải mái khi leo núi hay đổi chỗ ở.`,
  },
  {
    id: "art-guide-ma-thien-lanh",
    authorId: "u-content-staff-demo",
    title: "Thung lũng Ma Thiên Lãnh: cung trekking cho người thích khám phá",
    slug: "thung-lung-ma-thien-lanh-trekking",
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Đường mòn xuyên rừng, suối đá và những lưu ý an toàn khi trekking quanh núi Bà Đen.",
    daysAgo: 6,
    content: `Nằm giữa núi Bà Đen và các ngọn núi lân cận, thung lũng Ma Thiên Lãnh là nơi nhiều nhóm trekking chọn để thử sức. Khác với lối lên núi bằng cáp treo hay đường bậc đá quen thuộc, các cung đường ở đây đi qua rừng, suối đá và những đoạn dốc cần dùng cả tay lẫn chân.

## Cung đường có gì

Đường mòn thường bắt đầu từ chân núi, men theo khe suối rồi leo dần qua những tảng đá lớn. Càng lên cao, rừng càng thưa và tầm nhìn mở ra phía đồng bằng. Vào mùa mưa, suối có nước, nhiều đoạn rất đẹp nhưng cũng trơn và nguy hiểm hơn hẳn.

Tùy cung đường và sức của nhóm, một chuyến có thể kéo dài từ nửa ngày đến cả ngày, một số nhóm chọn cắm trại qua đêm.

## Đi cùng người dẫn đường

Đây không phải cung đường nên tự đi nếu chưa quen. Lối mòn có nhiều ngã rẽ, sóng điện thoại chập chờn, đã có những trường hợp lạc đường phải nhờ cứu hộ. Hãy đi cùng người dẫn đường địa phương hoặc nhóm có kinh nghiệm, và báo cho người ở nhà lộ trình cùng giờ dự kiến quay về.

## Chuẩn bị

- Giày trekking đế bám, găng tay để bám đá.
- Nước uống ít nhất hai lít mỗi người, đồ ăn năng lượng.
- Đèn đội đầu, còi, sạc dự phòng và bộ sơ cứu cơ bản.
- Quần áo dài tay để tránh cây gai và côn trùng.

## Nên đi lúc nào

Mùa khô an toàn hơn vì đá không trơn và suối ít nước. Luôn xuất phát sớm để có đủ thời gian quay về trước khi trời tối, và sẵn sàng quay đầu nếu thời tiết xấu đi.

## Nghỉ ngơi sau chuyến đi

Sau một ngày trekking, một homestay gần chân núi với giường êm, nước nóng và bữa tối nấu sẵn là phần thưởng xứng đáng. Hãy đặt chỗ trước và báo chủ nhà giờ về dự kiến để được chuẩn bị chu đáo.`,
  },
  {
    id: "art-guide-cho-long-hoa",
    authorId: "u-staff-demo",
    title: "Một buổi sáng ở chợ Long Hoa",
    slug: "buoi-sang-cho-long-hoa",
    imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Chợ lâu đời cạnh Tòa Thánh: ăn sáng, mua đặc sản và xem nhịp sống của người Hòa Thành.",
    daysAgo: 8,
    content: `Chợ Long Hoa ở Hòa Thành, chỉ cách Tòa Thánh Cao Đài một quãng ngắn, là một trong những khu chợ lâu đời và sầm uất nhất Tây Ninh. Ghé chợ vào buổi sáng là cách dễ nhất để thấy nhịp sống thường ngày của người dân nơi đây.

## Đi chợ lúc nào

Chợ đông nhất từ sáng sớm đến khoảng 9 giờ, khi hàng rau, trái cây và đồ ăn sáng đều tươi. Nếu định xem buổi lễ 12 giờ ở Tòa Thánh, bạn có thể dạo chợ buổi sáng, ăn nhẹ rồi đi bộ sang là vừa.

## Ăn sáng gì

Khu ẩm thực trong và quanh chợ có đủ món quen thuộc của miền Nam: bánh canh, hủ tiếu, bánh mì, xôi và các món chay. Hòa Thành có nhiều tín đồ Cao Đài ăn chay, nên đồ chay ở đây phong phú và nấu rất khéo, đáng thử ngay cả khi bạn không ăn chay.

## Mua gì về làm quà

- Bánh tráng các loại, từ bánh tráng phơi sương đến bánh tráng trộn.
- Muối tôm, muối ớt Tây Ninh.
- Trái cây theo mùa, như mãng cầu vùng núi Bà Đen.
- Các loại mứt, bánh khô đóng gói sẵn, dễ mang đi xa.

Nên hỏi giá trước khi mua, và mua ở những sạp có niêm yết hoặc có nhiều người địa phương mua.

## Vài lưu ý nhỏ

Lối đi trong chợ khá hẹp vào giờ cao điểm, hãy giữ đồ cá nhân cẩn thận và hạn chế mang ba lô lớn. Nên gửi xe ở các bãi giữ xe quanh chợ. Nhiều sạp đã nhận chuyển khoản, nhưng mang theo tiền lẻ vẫn tiện hơn.

## Kết hợp vào lịch trình

Một buổi sáng hợp lý là: dạo chợ Long Hoa và ăn sáng, ghé Tòa Thánh xem buổi lễ trưa, rồi chiều đi tiếp lên núi Bà Đen. Ở homestay gần Hòa Thành giúp bạn đi bộ hoặc chạy xe vài phút là tới chợ.`,
  },
  {
    id: "art-guide-dat-phong-nhom",
    authorId: "u-content-staff-demo",
    title: "Kinh nghiệm đặt homestay Tây Ninh cho nhóm đông",
    slug: "kinh-nghiem-dat-homestay-nhom-dong",
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Chia phòng theo số người, đặt sẵn dịch vụ BBQ, đưa đón và thanh toán gọn trong một đơn.",
    daysAgo: 10,
    content: `Đi Tây Ninh theo nhóm bạn, công ty hay đại gia đình thì vui, nhưng khâu đặt chỗ ở thường là phần khiến người tổ chức đau đầu nhất. Vài kinh nghiệm dưới đây sẽ giúp bạn chốt chỗ nhanh và ít phát sinh hơn.

## Chốt số người và ngày trước

Trước khi tìm phòng, hãy chốt chính xác số người lớn, trẻ em và ngày nhận, trả phòng. Khi tìm trên Homestay Tây Ninh, nhập đúng số khách và ngày ở, hệ thống chỉ hiện những nơi còn đủ phòng trống, giúp bạn khỏi mất công hỏi từng chủ nhà.

## Chia phòng thông minh

Với nhóm đông, kết hợp nhiều loại phòng thường rẻ và thoải mái hơn ép tất cả vào một căn lớn. Ví dụ nhóm mười người có thể đặt hai phòng bốn người và một phòng hai người trong cùng một homestay. Bạn có thể chọn nhiều phòng và số lượng từng loại ngay trong một lần đặt, tổng tiền được tính lại tức thì.

## Đặt dịch vụ ngay từ đầu

BBQ, đưa đón, thuê xe hay bữa sáng nên được thêm vào khi đặt phòng để chủ nhà kịp chuẩn bị. Mỗi phòng có thể gắn dịch vụ riêng, nên nhóm nào cần gì thì chọn nấy. Trong lúc ở, nếu muốn thêm dịch vụ, nhân viên homestay vẫn có thể bổ sung vào đơn và hóa đơn sẽ tự cập nhật.

## Hiểu rõ cách tính tiền

Tổng hóa đơn gồm tiền phòng theo số đêm, tiền dịch vụ và thuế 10%. Vào mùa cao điểm hoặc dịp lễ, một số homestay áp dụng giá theo mùa. Hãy kiểm tra kỹ bảng tạm tính trước khi xác nhận để cả nhóm thống nhất chi phí, dễ chia tiền sau chuyến đi.

## Thanh toán và giữ chỗ

Sau khi đặt, bạn có thể thanh toán chuyển khoản qua mã VietQR. Nội dung chuyển khoản là mã đơn, hệ thống tự đối soát và cập nhật trạng thái khi tiền về. Nếu muốn trả tiền mặt khi đến nơi, chủ nhà hoặc nhân viên sẽ ghi nhận trực tiếp.

## Mẹo nhỏ cho người tổ chức

- Đặt sớm ít nhất hai tuần cho cuối tuần và dịp lễ.
- Lưu mã đơn và chia sẻ thông tin homestay cho cả nhóm.
- Báo trước giờ đến dự kiến, đặc biệt nếu nhóm đến muộn.
- Đọc kỹ tiện ích như chỗ đậu xe, bếp nấu và khu BBQ trước khi chốt.

Chuẩn bị kỹ một chút ở khâu đặt phòng, cả nhóm sẽ có thêm thời gian để tận hưởng chuyến đi.`,
  },
];

// Prices for "Transit Stay Mộc Bài" (homestay card shows 150.000đ/đêm; the cheapest room matches it).
export const MOC_BAI_PRICE_FROM = 150000;
export const MOC_BAI_ROOM_PRICES: Record<string, number> = {
  "room-hs-moc-bai-single": 150000,
  "room-demo-moc-bai": 200000,
  "room-hs-moc-bai-quad": 290000,
};
