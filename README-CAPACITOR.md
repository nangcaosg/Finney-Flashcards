# Đóng gói Android bằng Capacitor — Finney Flashcards

Tác giả / Author: Sora Nguyen · nangcaosg@gmail.com

## Yêu cầu
- Node.js 18 trở lên, npm.
- Android Studio (kèm Android SDK) để build APK/AAB.
- JDK 17 (Android Studio thường đã kèm).

## Các bước
```bash
npm install              # cài @capacitor/core, @capacitor/android, @capacitor/cli
npm run build:www        # gom web app vào www/ (không gồm .git, sw.js, video thừa)
npx cap add android      # chỉ làm một lần: tạo thư mục android/
npm run cap:sync         # build www/ rồi đồng bộ vào android/
npm run cap:open         # mở dự án trong Android Studio
```

## Cấu hình Android bắt buộc (bản phát hành hiện tại)
Sau `npx cap add android`, sửa `android/variables.gradle`:
```gradle
ext {
    minSdkVersion = 24
    compileSdkVersion = 36
    targetSdkVersion = 36
}
```
Sau đó sửa `android/app/build.gradle`, trong `defaultConfig`:
```gradle
versionCode 3
versionName "1.0.0"
```
Thông tin tác giả và hỗ trợ: Sora Nguyen · nangcaosg@gmail.com (đã có trong `privacy.html` và `package.json`).

## Quyền ghi âm (bắt buộc cho Mom's Voice và Shadowing)
Thêm vào `android/app/src/main/AndroidManifest.xml`, trong thẻ `<manifest>`:
```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```
Sau đó kiểm tra trên thiết bị thật: bấm ghi âm lần đầu, phải hiện hộp hỏi quyền micro.
Nếu không hiện, kiểm tra `WebChromeClient` của WebView trong Capacitor để cho phép yêu cầu quyền micro.

## Lưu ý quan trọng
- App chạy qua `https://localhost` nhờ `androidScheme: "https"`, nên `getUserMedia` và IndexedDB hoạt động như trên web.
- Toàn bộ tài nguyên đã nằm trong gói (không CDN, không Google Fonts). App có thể chạy hoàn toàn không cần mạng.
- Mục Privacy & Credits trong Góc Phụ huynh mở `privacy.html` trong cùng app.
- Trước khi nộp Google Play: thay `versionCode`/`versionName` trong `android/app/build.gradle`, tạo keystore phát hành, và build AAB.
- Đối tượng Families: không quảng cáo, không SDK theo dõi, dữ liệu chỉ lưu trên thiết bị. Xem `privacy.html`.
