# Chuẩn bị lên Google Play — Finney Flashcards

Tác giả / Author: Sora Nguyen · Email hỗ trợ: nangcaosg@gmail.com
Package: `com.nangcaosg.finneyflashcards`

> Ghi chú: các yêu cầu dưới đây đã đối chiếu với trang chính sách Google Play tại thời điểm chuẩn bị. Trước khi nộp, kiểm tra lại trong Play Console vì chính sách thay đổi thường xuyên.

---

## 1. Tài khoản và điều kiện nộp

- [ ] Tài khoản Google Play Developer (phí đăng ký một lần, 25 USD).
- [ ] Xác minh danh tính theo yêu cầu của Play Console.
- [ ] Tài khoản cá nhân tạo sau tháng 11/2023: cần chạy **kiểm thử đóng (closed testing)** với đủ số người thử nghiệm trong đủ số ngày liên tục trước khi đưa lên production. Kiểm tra số lượng và thời hạn hiện hành trong Play Console.
- [ ] Đăng ký app trong Play Console (yêu cầu đăng ký ứng dụng của Google).

## 2. Kỹ thuật bắt buộc

### 2.1 Target API level (bắt buộc)
- App mới và bản cập nhật phải target **Android 16 (API 36)** trở lên từ **31/08/2026**.
- Trong dự án Capacitor (`android/`), đặt:
  - `compileSdkVersion = 36`, `targetSdkVersion = 36` (thường nằm trong `android/variables.gradle`).
- Nếu Capacitor sinh ra mặc định thấp hơn, nâng phiên bản `@capacitor/*` lên bản hỗ trợ API 36 rồi chạy lại `npx cap sync`.

### 2.2 Phiên bản và ký
- Bản phát hành này: `versionCode 3`, `versionName "1.0.0"`. Các lần sau tăng `versionCode` dần (4, 5, …).
- `minSdkVersion 24`, `compileSdkVersion 36`, `targetSdkVersion 36`.
- Tạo keystore phát hành. **Lưu an toàn** keystore và mật khẩu — mất là không cập nhật được app.
- Bật **Play App Signing** (Google giữ khóa ký, bạn giữ upload key).
- Build **Android App Bundle (.aab)**, không dùng APK cho Play.

### 2.3 Quyền
- `android.permission.RECORD_AUDIO` là quyền duy nhất nhạy cảm. Phải khai báo lý do trong phần Data safety (xem mục 5).
- Không thêm quyền nào khác nếu không cần (không vị trí, không danh bạ, không ID quảng cáo).
- Xóa `INTERNET` nếu app chạy hoàn toàn offline? Giữ lại nếu còn cần cho cập nhật sau này; ít nhất phải nêu rõ trong Data safety rằng không truyền dữ liệu.

### 2.4 Kiểm tra trước khi nộp
- [ ] App chạy hoàn toàn offline sau lần mở đầu tiên.
- [ ] Không có tham chiếu CDN ngoài (`cdn.tailwindcss.com`, `fonts.googleapis.com`) — đã gỡ.
- [ ] Ghi âm: hộp hỏi quyền micro hiện đúng; từ chối không làm crash app.
- [ ] Cổng phụ huynh chặn được mọi lối vào Góc Phụ huynh, micro và liên kết ra ngoài.
- [ ] "Delete All Family Data" xóa tiến độ, bản ghi âm, và đồng ý micro.
- [ ] Trang `privacy.html` mở được từ Góc Phụ huynh.

## 3. Privacy Policy (bắt buộc có URL công khai)

- Play Console yêu cầu **đường dẫn công khai** (https), không chấp nhận file cục bộ.
- Cách làm: đưa `privacy.html` lên GitHub Pages (repo `Finney-Flashcards`), ví dụ:
  `https://nangcaosg.github.io/Finney-Flashcards/privacy.html`
- Dán URL này vào **App content → Privacy policy** và vào phần cài đặt store listing.
- Nội dung trang phải khớp với Data safety (xem mục 5).

## 4. Store listing

### 4.1 Thông tin cơ bản
| Mục | Nội dung |
|---|---|
| Tên app (≤ 30 ký tự) | Finney Flashcards |
| Ngôn ngữ mặc định | Tiếng Việt |
| Ngôn ngữ bổ sung | English (United States) |
| Danh mục | Giáo dục (Education) |
| Thẻ (tags) | Giáo dục mầm non, Học tiếng Anh, Flashcard, Trẻ em |
| Email liên hệ | nangcaosg@gmail.com |
| Website | (để trống hoặc điền khi có) |

### 4.2 Mô tả ngắn (≤ 80 ký tự)
- **VI:** Học tiếng Anh song ngữ cùng cô giáo cá Finney cho bé 3–6 tuổi.
- **EN:** Bilingual English flashcards with Teacher Finney for kids aged 3–6.

### 4.3 Mô tả đầy đủ (≤ 4000 ký tự) — Tiếng Việt
```
Finney Flashcards giúp bé 3–6 tuổi học từ vựng tiếng Anh song ngữ Việt–Anh, cùng cô giáo cá Finney và phụ huynh.

🐟 Cô giáo cá Finney: cổ vũ bé mỗi khi học, nói tiếng Anh và tiếng Việt rõ ràng.

📚 Nội dung bám theo chương trình làm quen tiếng Anh mầm non (Thông tư 50/2020/TT-BGDĐT):
• Chào hỏi, lệnh trong lớp, gia đình, cơ thể, đồ ăn, trái cây, động vật, màu sắc, số đếm, hình, trường học, phương tiện, thiên nhiên và nhiều chủ đề khác.
• Nội dung được phân theo lớp Mầm, Chồi, Lá để bé chỉ thấy những từ phù hợp với độ tuổi.

🎮 Học qua chơi:
• Nghe và chọn hình, nối hình với từ, nối từ tiếng Việt với tiếng Anh.
• Bài kiểm tra nhanh 10–20 từ, lấy từ bé đã học.
• Sổ từ vựng: nghe lại từng từ, xem từ đã thuộc.

🎙️ Giọng của bố mẹ: bố mẹ ghi âm từng từ bằng giọng của mình. Bé nghe lại giọng mẹ mỗi ngày.

🗣️ Nhại theo (Shadowing): bé nghe câu mẫu, nhại lại, và nghe lại chính giọng mình. Mọi bản ghi âm chỉ lưu trên thiết bị.

⏰ Hẹn giờ bảo vệ mắt: bố mẹ chọn thời lượng chơi, hết giờ app nhắc bé nghỉ mắt.

👨‍👩‍👧 Góc Phụ huynh (sau cổng phép tính): xem tiến độ, thời gian học, xuất dữ liệu, và xóa toàn bộ dữ liệu bất cứ lúc nào.

🔒 Riêng tư và an toàn:
• Không quảng cáo, không SDK theo dõi, không thu thập dữ liệu cá nhân của trẻ em.
• Toàn bộ tiến độ và bản ghi âm chỉ lưu trên thiết bị của bạn. Không gửi lên máy chủ.
• Hoạt động hoàn toàn offline sau khi tải xong.

Chính sách quyền riêng tư: [URL privacy.html]
Liên hệ hỗ trợ: nangcaosg@gmail.com
```

### 4.4 Mô tả đầy đủ — English
```
Finney Flashcards helps children aged 3–6 learn bilingual English–Vietnamese vocabulary with Teacher Finney and a parent.

🐟 Teacher Finney cheers every step of learning.

📚 Content follows the early-childhood English curriculum (Circular 50/2020/TT-BGDĐT): greetings, classroom commands, family, body, food, fruit, animals, colors, numbers, shapes, school, vehicles, nature and more. Words are grouped into the Mầm, Chồi and Lá classes so children only see content suited to their age.

🎮 Learning through play: listen-and-pick, match picture to word, match Vietnamese to English, quick quizzes of 10–20 words, and a vocabulary notebook.

🎙️ Parent's voice: parents record each word in their own voice.

🗣️ Shadowing: children listen to a model sentence, repeat it, and replay their own voice. All recordings stay on the device.

⏰ Eye-break timer: parents choose a play time, and the app reminds the child to rest their eyes.

👨‍👩‍👧 Parents' Corner (behind a parental gate): progress, export and permanent deletion of all data.

🔒 Privacy: no ads, no tracking SDKs, no personal data collected from children. All progress and recordings stay on the device. Works offline after download.

Privacy policy: [privacy.html URL]
Support: nangcaosg@gmail.com
```

### 4.5 Đồ họa
| Loại | Kích thước | Ghi chú |
|---|---|---|
| Icon app | 512 × 512 px, PNG 32-bit | Dùng hình cô Finney, nền đơn sắc |
| Feature graphic | 1024 × 500 px, JPG/PNG | Cô Finney và Coca, dòng chữ ngắn |
| Ảnh chụp điện thoại | 2–8 ảnh, tối thiểu 320 px, tối đa 3840 px, tỉ lệ ≤ 2:1 | Chụp màn Chủ đề, Nghe & chọn, Nối hình, Shadowing, Phòng cô Finney |
| Ảnh chụp máy tính bảng 7" và 10" | Tương tự, ít nhất 1 ảnh cho mỗi cỡ nếu app hỗ trợ tablet | iPad-style layout đã sẵn sàng |
| Video giới thiệu (tùy chọn) | YouTube link | Dùng `finney-intro-ipad.mp4` (đã nén) hoặc video mới |

**Lưu ý trẻ em:** ảnh chụp không được chứa thông tin cá nhân của bé thật. Dùng hình minh họa hoặc bé mẫu có sự đồng ý của phụ huynh.

## 5. App content (Nội dung ứng dụng) — trả lời trong Play Console

### 5.1 Quảng cáo
- App có chứa quảng cáo? **Không.**

### 5.2 Đối tượng mục tiêu (Target audience)
- Chọn độ tuổi mục tiêu: **chỉ trẻ em, 5 tuổi trở xuống hoặc 6–8 tuổi tùy phạm vi**. Đặt trong khoảng **dưới 13 tuổi**.
- Chọn **Families** nếu muốn gia nhập chương trình Designed for Families. Điều này yêu cầu tuân thủ thêm các quy tắc Families.
- Khai báo app không hấp dẫn trẻ dưới 5 tuổi nếu chỉ phục vụ nhóm 3–6 tuổi; kiểm tra gợi ý của Play Console.

### 5.3 Quyền truy cập app (App access)
- App có yêu cầu đăng nhập? **Không.** Tất cả chức năng dùng được ngay sau khi cài đặt.
- Cổng phụ huynh là phép tính đơn giản, nằm trong app; không cần tài khoản thử. Nêu rõ điều này trong phần ghi chú cho người review.

### 5.4 Bảng câu hỏi xếp hạng nội dung (IARC)
- Chọn danh mục app: Ứng dụng giáo dục / trẻ em.
- Trả lời: không có bạo lực, không nội dung tình dục, không ngôn từ thô tục, không cờ bạc, không mua hàng trong app (nếu chưa thêm), không chia sẻ vị trí, không tương tác người dùng.
- Trả lời về ghi âm: app có ghi âm giọng người dùng, chỉ lưu trên thiết bị.

### 5.5 Tin tức, sức khỏe, tài chính
- Không thuộc các danh mục này.

### 5.6 Data safety (An toàn dữ liệu)
Trả lời theo đúng nội dung `privacy.html`:

| Câu hỏi | Trả lời |
|---|---|
| Ứng dụng có thu thập dữ liệu người dùng không? | Không (dữ liệu chỉ xử lý trên thiết bị) |
| Ứng dụng có chia sẻ dữ liệu với bên thứ ba không? | Không |
| Dữ liệu có được mã hóa khi truyền không? | Không áp dụng vì không truyền dữ liệu |
| Người dùng có thể yêu cầu xóa dữ liệu không? | Có — nút "Delete All Family Data" trong Góc Phụ huynh |
| Ghi âm (audio) | Có ghi âm, lưu trên thiết bị, không truyền ra ngoài, dùng cho chức năng luyện phát âm và nghe lại |
| Tiến độ học | Lưu trên thiết bị, không truyền ra ngoài |
| Quyền RECORD_AUDIO | Dùng để ghi giọng mẹ và giọng bé cho chức năng học; không dùng cho quảng cáo hay phân tích |

**Lưu ý:** Nếu Play Console đánh dấu một phần là "thu thập", chỉ trả lời "có thu thập" khi dữ liệu rời khỏi thiết bị. Dữ liệu chỉ xử lý cục bộ thường khai là không thu thập, nhưng phải khớp với chính sách.

### 5.7 Vùng nội dung khác
- Thông tin tài chính: không.
- Quảng cáo dành cho trẻ em: không có.
- Hình ảnh/nội dung do người dùng tạo: có (bản ghi âm), chỉ lưu cục bộ.

## 6. Chính sách Families (bắt buộc đối với app trẻ em)
- [ ] Không quảng cáo; nếu thêm sau này, chỉ dùng SDK quảng cáo đã được chứng nhận cho Families.
- [ ] Không có liên kết ra ngoài nếu không có cổng phụ huynh. Hiện các liên kết chỉ nằm trong Góc Phụ huynh (sau cổng).
- [ ] Không yêu cầu trẻ cung cấp thông tin cá nhân.
- [ ] Không gửi dữ liệu trẻ ra bên ngoài.
- [ ] Không có mua hàng trong app cho trẻ mà không có cổng phụ huynh. Nếu thêm gói mua, dùng Play Billing và cổng phụ huynh.

## 7. Thương mại
- Hiện app **miễn phí**. Nếu sau này bán gói (mua một lần hoặc đăng ký):
  - Dùng Google Play Billing.
  - Đặt cổng phụ huynh trước mọi giao dịch.
  - Cập nhật Data safety và store listing.

## 8. Phát hành theo bước
1. **Internal testing**: 1–2 máy thử nội bộ, kiểm tra cài đặt và chạy offline.
2. **Closed testing**: mời đủ số người thử nghiệm theo yêu cầu Play Console, chạy đủ số ngày liên tục.
3. **Production**: bật sau khi pass kiểm tra chính sách và không còn lỗi quan trọng.

Ghi chú phát hành (release notes) lần đầu:
```
Phiên bản đầu tiên: học từ vựng tiếng Anh song ngữ cùng cô giáo cá Finney, Shadowing trên thiết bị, Góc Phụ huynh với cổng phép tính.
```

## 9. Checklist cuối trước khi nộp
- [ ] minSdk = 24, targetSdk = 36, compileSdk = 36, versionCode = 3.
- [ ] `.aab` đã ký bằng Play App Signing.
- [ ] Privacy policy có URL công khai và khớp Data safety.
- [ ] Icon, feature graphic, ảnh chụp đã đủ kích thước.
- [ ] Đã trả lời đủ mục App content (quảng cáo, đối tượng, IARC, data safety, quyền truy cập).
- [ ] Đã thêm ghi chú cho người review: cổng phụ huynh là phép tính đơn giản, app không cần đăng nhập.
- [ ] Kiểm tra trên thiết bị thật: cài đặt, offline, micro, Delete All.
- [ ] Đã qua closed testing theo yêu cầu.
