# Visa VietTin V8

Giải nén rồi tải tất cả các tệp vào thư mục gốc của repository visaviettin đã cập nhật đủ V2 đến V7. Giữ nguyên các tệp cũ, ghi đè language.js và vercel.json. Commit một lần để Vercel nhận đủ tệp.

## Triển khai

Vercel dùng vercel.json để chạy node build.cjs và phục vụ dist. Không cần npm install, biến môi trường hay tải thư mục dist lên GitHub. Nếu dự án từng đặt Root Directory, kiểm tra thư mục được chọn có index.html, app.js, data.json và build.cjs.

## Kiểm tra sau triển khai

Truy cập tên miền thử nghiệm của Vercel với /visa-my, /visa-nhat-ban, /dich-vu-visa, /dich-vu-khac, /bai-viet, /ve-chung-toi, /lien-he và /privacy-policy. Mở một bài rồi tải lại. Thử chọn UK và quay về trang chủ.

## Bảo trì

- Sửa nội dung Visa Mỹ trong us và usEn ở build.cjs. Các trang còn lại lấy nội dung từ data.json, blog.json và posts*.json. Dữ liệu cũ cần được rà soát về chính sách, lệ phí, thời hạn và cam kết trước khi dùng chính thức.
- Các ảnh cờ lấy từ FlagCDN, được đóng gói trong flags.json. Giao diện trang con dùng pages.css và pages.js.
- Website vẫn sử dụng trang chủ V7 làm mẫu. Mỗi lần triển khai, build.cjs tạo lại trang chủ và các trang chi tiết trong dist. Giữ nguyên các tệp nguồn V7. Nếu thử trên máy, chạy node build.cjs bằng Node.js 22 và dùng máy chủ tĩnh hỗ trợ đường dẫn không có đuôi .html trong dist.
- Kiểm tra các ảnh hồ sơ ở trang chủ trước khi chia sẻ rộng rãi. Bản cập nhật không bổ sung dữ liệu khách hàng.
