# Visa Viettin · VI / UK

Website tĩnh HTML, CSS, JavaScript. Không cần cài Node.js, cơ sở dữ liệu hoặc biến môi trường.

## Triển khai

1. Tạo repository GitHub mới dành riêng cho Visa Viettin. Giải nén và đưa toàn bộ tệp bên trong lên thư mục gốc. Đảm bảo nhìn thấy index.html ngay khi mở repository.
2. Trong Vercel, chọn Add New → Project và nhập repository vừa tạo. Chọn Framework Preset là Other, Root Directory là ./ và để mặc định phần build. Chọn Deploy.
3. Dùng tên miền thử nghiệm của Vercel để kiểm tra hai cờ, danh mục visa, bài viết và thông tin liên hệ trước khi gắn tên miền chính. Giữ website WordPress cũ trong khi chuyển đổi.

## Kiểm tra trên máy tính

Trong thư mục đã giải nén, chạy `python -m http.server 8080` nếu máy đã cài Python. Mở http://localhost:8080/ trong trình duyệt. Mở trực tiếp index.html bằng file:// có thể khiến trình duyệt chặn tải JSON.

## Nội dung

- index.html chứa giao diện và thông tin liên hệ. premium.css và language.js điều khiển hiệu ứng, ngôn ngữ và cờ. app.js xử lý tra cứu và đọc bài.
- Dùng ?lang=vi hoặc ?lang=en để chỉ định ngôn ngữ. Lựa chọn bằng cờ được lưu trong trình duyệt.
- data.json chứa các trang dịch vụ. Giữ nguyên thứ tự vì tên tiếng Anh trong language.js tương ứng theo vị trí.
- blog.json lập chỉ mục cho posts*.json. Đây là bản sao văn bản tĩnh, không tự đồng bộ WordPress. Chưa bao gồm toàn bộ ảnh, biểu mẫu hoặc hệ thống quản trị.
- Văn bản chi tiết vẫn là tiếng Việt. Liên kết Google Translate mở trang gốc trên visaviettin.vn và phụ thuộc vào đường dẫn cũ. Cần thiết lập đường dẫn tương ứng hoặc chuyển hướng trước khi thay website cũ để bảo toàn liên kết và SEO.
- Rà soát quy định visa và thông tin liên hệ trước khi phát hành công khai.
