Bài tập 3: Thêm JavaScript xử lý sự kiện và thao tác DOM
Mô tả
• Bổ sung JavaScript để thêm tính năng tương tác cho trang web:
• Tìm kiếm/Lọc sản phẩm: Cho phép người dùng nhập từ khóa để tìm sản phẩm theo 
tên. Khi thực hiện tìm kiếm, chỉ những sản phẩm có tên chứa từ khóa (không phân 
biệt hoa thường) được hiển thị, các sản phẩm khác ẩn đi.
• Hiển thị form "Thêm sản phẩm": Thêm một nút "Thêm sản phẩm" trên trang. Khi 
bấm nút này, hiện ra form cho phép nhập thông tin sản phẩm mới (form này đã tạo ở
bài 1 hoặc sẽ tạo bổ sung). Việc ẩn/hiện form được thực hiện bằng JS (ví dụ: form ẩn 
mặc định, bấm nút thì hiện, bấm lần nữa thì ẩn lại).
• Yêu cầu sử dụng DOM API để lấy phần tử và cập nhật giao diện (ví dụ: 
document.querySelector, .style.display hoặc thêm/xóa class CSS).
• Sử dụng sự kiện (event) để bắt các hành động của người dùng: sự kiện click vào 
nút, sự kiện submit form, hoặc sự kiện nhập liệu (keyup) cho ô tìm kiếm.
Hướng dẫn
1. Chuẩn bị tệp JS: Tạo file script.js và nhúng vào cuối trang HTML (trước thẻ
</body>):
<script src="script.js"></script>
Đảm bảo file JS được nhúng sau các phần HTML (để có thể truy cập các phần tử đã 
tạo).
2. Thêm phần tử giao diện (HTML) nếu cần:
3. Thêm một ô input và nút cho chức năng tìm kiếm, nếu chưa có từ bài 1. Ví dụ đặt ở
trên danh sách sản phẩm:
<input type="text" id="searchInput" placeholder="Tìm kiếm sản phẩm...">
<button id="searchBtn">Tìm</button>
4. Thêm nút "Thêm sản phẩm" để mở form thêm mới. Ví dụ đặt bên trên hoặc dưới 
danh sách sản phẩm:
<button id="addProductBtn">Thêm sản phẩm</button>
5. Đảm bảo form thêm sản phẩm (có thể dùng lại form liên hệ hoặc tạo form mới) có 
id để dễ truy cập. Ví dụ: <form id="addProductForm" class="hidden"> ... 
</form> và CSS .hidden { display: none; } để form ẩn mặc định.
6. Xử lý sự kiện tìm kiếm:
7. Sử dụng document.getElementById hoặc querySelector để lấy ô nhập tìm kiếm và 
nút tìm kiếm.
8. Gắn sự kiện cho nút tìm hoặc ô nhập (ví dụ
searchBtn.addEventListener('click', ...)).
9. Trong hàm xử lý, lấy giá trị từ ô nhập (searchInput.value), chuyển về chữ thường để
so sánh.
10.Duyệt qua danh sách các sản phẩm (có thể dùng 
document.querySelectorAll('.product-item') để lấy tất cả sản phẩm). Với mỗi 
sản phẩm, lấy tên (vd: phần tử có class .product-name bên trong) và kiểm tra xem 
tên có chứa từ khóa tìm kiếm không:
o Nếu có, hiển thị sản phẩm đó (ví dụ element.style.display = "" hoặc gỡ
lớp ẩn nếu dùng class).
o Nếu không, ẩn sản phẩm (element.style.display = "none" hoặc thêm lớp 
ẩn).
11. Xử lý sự kiện nút "Thêm sản phẩm":
12. Lấy phần tử form thêm sản phẩm (vd: addProductForm) và nút addProductBtn.
13. Gắn sự kiện click cho addProductBtn. Trong hàm xử lý, kiểm tra nếu form đang ẩn 
thì hiện ra, nếu đang hiện thì ẩn đi (toggle):
o Cách 1: Sử dụng class CSS: thêm hoặc loại bỏ class "hidden" cho form.
o Cách 2: Thay đổi trực tiếp kiểu hiển thị:
if (addProductForm.style.display === "none") {
 addProductForm.style.display = "block";
} else {
 addProductForm.style.display = "none";
}
o Nếu form ẩn bằng class, có thể dùng classList.toggle("hidden").
14.Kiểm tra:
15. Thử nhập các từ khóa khác nhau vào ô tìm kiếm và nhấn "Tìm", kiểm tra xem danh 
sách sản phẩm lọc đúng chưa. (Ví dụ: tìm "Sách A" chỉ còn hiện sản phẩm A).
16. Thử nhấn nút "Thêm sản phẩm" xem form có xuất hiện và ẩn đi khi nhấn lại không. 
Đảm bảo các thao tác không gây lỗi JavaScript (mở console kiểm tra nếu cần).