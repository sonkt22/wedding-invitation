# Thiệp cưới Thanh Sơn & Trà My

Trang thiệp cưới one-page lấy cảm hứng từ mẫu HTML được cung cấp, dùng thông tin ngày cưới, gia đình, địa điểm và ảnh có trong mẫu. Giao diện có nền giấy, phong cách burgundy, bì thư, đếm ngược, chỉ đường, tải lịch `.ics`, album ảnh phóng lớn, RSVP và sổ lưu bút.

## Chạy trên máy

```bash
npm install
npm start
```

Mở địa chỉ local mà `live-server` hiển thị. Trang bắt đầu ở bìa thiệp; bấm **Mở thiệp** để xem nội dung bên trong. Ảnh thiệp được lưu cục bộ trong `src/assets/images`. Font chữ tải từ Google Fonts. Sổ lưu bút chỉ lưu trên trình duyệt/thiết bị hiện tại; RSVP hiện chỉ hiển thị thông báo và chưa gửi dữ liệu tới máy chủ.

## Tùy chỉnh

- Nội dung: `src/index.html`
- Tên cô dâu chú rể ở đầu thiệp nằm trong `.couple-names`, mỗi tên một dòng.
- Bộ đếm ngược và lịch trong mục **Thông tin tiệc cưới** lấy ngày giờ từ `datetime` của `#reception-date`.
- Hình ảnh: `src/assets/images`
- Nhạc nền: đặt bản MP3 **Beautiful in White** mà bạn có quyền sử dụng tại `src/assets/audio/beautiful-in-white.mp3`. Tệp không đi kèm dự án. Nhạc phát lặp khi bấm **Mở thiệp**; nút ♫ ở góc dưới bên phải dùng để bật hoặc tắt.
- Màu sắc, bố cục và responsive: `src/css/style.css`
  - Chỉnh khoảng cách dọc giữa các mục bằng `.section-pad` và khoảng trống dưới “Mở lời mời” bằng `.hero-inner`.
- Hiệu ứng hiện nội dung, pháo hoa trên bìa trước khi vào thiệp và hiệu ứng cuộn: `src/css/animations.css`
  - Chỉnh kích thước pháo hoa bằng `font-size` của `.firework-burst`.
- Hiệu ứng bìa, kích hoạt pháo hoa, đếm ngược và thông báo RSVP: `src/js/main.js`
- Dữ liệu tham khảo: `src/data/wedding-info.json`

Form RSVP hiện chỉ hiển thị thông báo trong trình duyệt, chưa gửi phản hồi đến cô dâu chú rể. Cần kết nối backend hoặc dịch vụ biểu mẫu trước khi dùng làm thiệp thật.

## Đưa website lên GitHub Pages miễn phí

Workflow tại `.github/workflows/deploy.yml` sẽ tự đăng website trong thư mục `src` lên GitHub Pages mỗi khi push lên nhánh `main`.

1. Tạo một repository mới trên GitHub. Nếu muốn URL dạng `https://<tên-tài-khoản>.github.io`, đặt tên repository là `<tên-tài-khoản>.github.io`; nếu không, URL sẽ có thêm tên repository ở cuối.
2. Mở PowerShell tại thư mục dự án và thay `<username>` cùng `<repository>` bằng thông tin repository của bạn:

   ```powershell
   git init -b main
   git add .
   git commit -m "Prepare wedding invitation website"
   git remote add origin https://github.com/<username>/<repository>.git
   git push -u origin main
   ```

3. Trong repository trên GitHub, vào **Settings → Pages**, chọn **GitHub Actions** ở mục **Build and deployment → Source**.
4. Vào tab **Actions** và chờ workflow **Deploy static site to GitHub Pages** chạy xong. GitHub sẽ hiển thị URL website trong phần **Settings → Pages**.

Nội dung thiệp và ảnh sẽ được công khai trên Internet khi website được deploy; hãy kiểm tra thông tin trước khi push.
# wedding-invitation
