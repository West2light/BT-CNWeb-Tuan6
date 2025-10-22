Bài tập 6 (Nâng cao): Hiệu ứng nâng cao với JavaScript
Chọn một trong các hướng sau để làm cho trang web sinh động và chuyên nghiệp hơn: 
- Hiệu ứng trực quan: Thêm hiệu ứng chuyển cảnh (transition) khi ẩn/hiện form hoặc khi 
lọc sản phẩm. Ví dụ: khi bấm "Thêm sản phẩm", thay vì form xuất hiện ngay lập tức, có thể
thêm lớp CSS để form trượt xuống mượt mà (sử dụng transition và thuộc tính như maxheight hoặc opacity). Gợi ý: đặt addProductForm.style.maxHeight = 
addProductForm.scrollHeight + "px" để mở rộng, và maxHeight = "0" để thu gọn, kèm 
CSS transition: max-height 0.5s. 
- Tìm kiếm nâng cao: Thay vì chỉ có một ô tìm kiếm đơn giản, bổ sung tính năng lọc nâng 
cao, ví dụ: thêm ô chọn (dropdown) để chọn khoảng giá, hoặc lọc theo danh mục sản 
phẩm. Khi đó, hàm lọc cần xét thêm điều kiện trên giá hoặc danh mục. 
- Sử dụng Fetch API (async/await): Giả sử dữ liệu sản phẩm được lấy từ máy chủ, viết mã 
sử dụng fetch để lấy dữ liệu sản phẩm. Có thể tạo một file JSON (vd: products.json) chứa 
mảng sản phẩm mẫu, sau đó dùng fetch('./products.json') và .then() hoặc 
async/await để lấy dữ liệu rồi hiển thị ra giao diện. (Lưu ý: Nếu mở file HTML trực tiếp, 
fetch local file có thể bị chặn do CORS, nên cần chạy trên máy chủ cục bộ hoặc dùng Live 
Server). 
- Tính năng khác: Sinh viên có thể sáng tạo thêm tính năng như sắp xếp sản phẩm theo 
tên hoặc giá, xóa sản phẩm khỏi danh sách, hoặc thậm chí mở popup chi tiết sản phẩm 
khi click vào một sản phẩm nào đó. Tất cả đều sử dụng kiến thức DOM, sự kiện và có thể
kết hợp async/await (ví dụ: xác nhận xóa bằng một thao tác async giả lập).