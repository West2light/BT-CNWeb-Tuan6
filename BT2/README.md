Bài tập 2: Thêm CSS để tạo layout và thiết kế responsive
Mô tả
• Viết file CSS để trang trí giao diện cho trang web cửa hàng đã tạo ở bài 1. Đảm bảo 
trang web có bố cục rõ ràng và responsive (hiển thị tốt trên cả màn hình lớn và điện 
thoại).
• Layout: Sử dụng CSS để chia bố cục trang: ví dụ, header cố định trên cùng, thanh 
menu ngang, danh sách sản phẩm chia cột trên màn hình lớn và xếp hàng dọc trên 
màn hình nhỏ.
• Thiết kế: Thêm màu sắc, khoảng cách, font chữ phù hợp để trang web nhìn chuyên 
nghiệp hơn.
• Responsive design: Sử dụng media queries để điều chỉnh kiểu dáng cho màn hình 
nhỏ (mobile) – ví dụ: chuyển layout sản phẩm thành 1 cột, ẩn bớt nội dung không 
cần thiết trên mobile,...
Hướng dẫn
1. Tạo file CSS: Tạo file style.css và liên kết trong trang HTML (thêm vào <head>: 
<link rel="stylesheet" href="style.css">).
2. Đặt style chung: Thiết lập các style chung cho trang, ví dụ font chữ, màu nền trang. 
Bạn có thể đặt body { font-family: sans-serif; line-height: 1.6; } để dễ
đọc hơn.
3. Styling Header:
4. Đặt header có nền (ví dụ màu tối) và chữ trắng, căn các mục menu ngang hàng.
5. Sử dụng display: flex; cho <nav> ul để tạo menu ngang. Loại bỏ style mặc định 
của list (list-style: none; margin: 0; padding: 0;).
6. Thêm khoảng cách giữa các mục menu (ví dụ nav ul li { margin-right: 20px; 
}).
7. Danh sách sản phẩm (Product list layout):
8. Sử dụng lớp hoặc ID đã có (như #product-list hoặc .product-item) để định kiểu.
9. Với màn hình rộng (desktop), có thể dùng flexbox hoặc CSS Grid để chia các sản 
phẩm thành nhiều cột. Ví dụ:
#product-list {
 display: flex;
 flex-wrap: wrap;
 gap: 20px; /* khoảng cách giữa các sản phẩm */
}
.product-item {
 flex: 1 1 30%; /* mỗi sản phẩm chiếm ~30% chiều ngang, co giãn linh 
hoạt */
 border: 1px solid #ccc;
 padding: 10px;
 border-radius: 4px;
 background: #fafafa;
}
Đoạn trên sẽ giúp hiển thị 3 sản phẩm một hàng (vì mỗi cái ~30% và có khoảng 
cách).
10.Định dạng bên trong mỗi sản phẩm: tên sản phẩm dùng font lớn hơn, in đậm; mô tả
và giá dùng font thường, có thể khác màu (vd: giá màu nổi bật).
11. Form và Footer:
12.Đặt form trong một khung hoặc canh lề cho đẹp. Ví dụ: form { max-width: 400px; 
margin: 20px auto; } để form nằm giữa trang với độ rộng tối đa 400px.
13. Style cho <input> và <textarea>: thêm padding, margin-bottom để các ô nhập liệu 
rõ ràng, có viền mờ.
14. Style cho nút gửi (button): màu nền nổi bật, chữ trắng, bo tròn nhẹ các góc. Thêm 
hiệu ứng hover (vd: sáng màu hơn khi hover).
15. Footer: căn giữa nội dung, chữ nhỏ hơn một chút và màu xám. Có thể thêm 
padding: 10px 0 và nền sẫm màu tương tự header.
16. Thiết kế Responsive: Sử dụng media query để điều chỉnh layout khi màn hình nhỏ:
17. Ví dụ, khi chiều rộng dưới 600px, chuyển danh sách sản phẩm sang hiển thị một cột:
@media (max-width: 600px) {
 #product-list {
 flex-direction: column;
 }
 .product-item {
 flex: 1 1 100%;
 }
 nav ul {
 flex-direction: column; /* menu dọc trên mobile */
 }
 nav ul li {
 margin: 5px 0; /* khoảng cách các mục menu dọc */
 }
}
18.Đảm bảo các phần tử như hình ảnh, bảng (nếu có) co dãn vừa màn hình nhỏ (maxwidth: 100% cho ảnh để ảnh không tràn khỏi màn hình).
19.Kiểm tra trên nhiều kích thước màn hình: Mở công cụ DevTools hoặc trình duyệt di 
động để kiểm tra trang ở các độ phân giải khác nhau. Đảm bảo bố cục và chữ đọc 
tốt trên mobile.