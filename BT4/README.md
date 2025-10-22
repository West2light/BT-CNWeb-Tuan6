Bài tập 4: Tích hợp toàn bộ – Form đăng ký sản phẩm mới, hiển thị và cập 
nhật danh sách sản phẩm
Mô tả
• Hoàn thiện trang web bằng cách cho phép thêm sản phẩm mới thông qua form và 
cập nhật vào danh sách sản phẩm trên trang mà không cần tải lại trang.
• Chức năng cụ thể:
• Khi người dùng nhập thông tin sản phẩm mới vào form "Thêm sản phẩm" (ví dụ: tên, 
giá, mô tả) và nhấn Submit, sử dụng JavaScript để validate dữ liệu và sau đó thêm 
sản phẩm mới vào danh sách hiện có.
• Validation: Kiểm tra các trường dữ liệu trước khi thêm:
o Tên sản phẩm không được rỗng.
o Giá phải là số hợp lệ và lớn hơn 0 (có thể dùng input type="number" và kiểm 
tra thêm).
o (Tuỳ chọn) Mô tả không quá ngắn, hoặc các trường khác tuỳ ý.
o Nếu không đạt, hiển thị thông báo lỗi (có thể dùng alert hoặc tạo thẻ <span>
thông báo dưới form).
• Nếu dữ liệu hợp lệ, tạo một phần tử HTML mới đại diện cho sản phẩm vừa nhập và 
chèn vào đầu danh sách (hoặc cuối danh sách) các sản phẩm. Xóa nội dung trong 
form (reset form) và ẩn form sau khi thêm.
• Đảm bảo rằng sản phẩm thêm mới cũng tương tác được với chức năng tìm kiếm/lọc 
(nghĩa là sau khi thêm, nếu tìm kiếm vẫn xét đến cả sản phẩm mới).
Hướng dẫn
1. Thiết kế trường thông tin sản phẩm: Đảm bảo form "Thêm sản phẩm" có các 
trường cần thiết. Ví dụ:
<form id="addProductForm" class="hidden">
 <h3>Thêm sản phẩm mới</h3>
 <label for="newName">Tên sản phẩm:</label>
 <input type="text" id="newName" required>
 <label for="newPrice">Giá:</label>
 <input type="number" id="newPrice" required>
 <label for="newDesc">Mô tả:</label>
 <textarea id="newDesc" rows="3"></textarea>
 <button type="submit">Thêm</button>
 <button type="button" id="cancelBtn">Hủy</button>
 <p id="errorMsg" style="color:red;"></p> <!-- Thông báo lỗi -->
</form>
Lưu ý: Thêm nút "Hủy" (type="button") để đóng form nếu người dùng không muốn 
thêm nữa, và một phần tử <p id="errorMsg"> để hiển thị lỗi (ẩn khi không có lỗi).
2. Bắt sự kiện submit của form: Trong script.js, lấy phần tử form thêm sản phẩm 
(đã có addProductForm) và gắn sự kiện:
addProductForm.addEventListener('submit', function(event) {
 event.preventDefault();
 // ... xử lý thêm sản phẩm
});
Dùng event.preventDefault() để tránh form gửi yêu cầu HTTP và reload trang.
3. Lấy giá trị và validate: Bên trong hàm xử lý submit:
4. Lấy giá trị từ các trường input:
const name = document.getElementById('newName').value.trim();
const price = document.getElementById('newPrice').value.trim();
const desc = document.getElementById('newDesc').value.trim();
5. Thực hiện kiểm tra hợp lệ:
o Nếu tên hoặc giá bị trống, hoặc giá không phải số dương, đặt thông báo lỗi (ví 
dụ: errorMsg.textContent = "Vui lòng nhập tên và giá hợp lệ!") và 
không tiếp tục thêm.
o Có thể dùng isNaN() hoặc chuyển price sang Number để kiểm tra.
o Nếu tất cả hợp lệ, xóa thông báo lỗi (errorMsg.textContent = "" hoặc ẩn 
nó đi).
6. Tạo phần tử sản phẩm mới: Sử dụng document.createElement để tạo các phần tử
cần thiết (article, h3, p, ...). Điền nội dung từ giá trị form:
const newItem = document.createElement('article');
newItem.className = 'product-item';
// Tạo các phần tử con và thêm vào newItem
const title = document.createElement('h3');
title.className = 'product-name';
title.textContent = name;
...
newItem.appendChild(title);
// (Tương tự tạo phần tử chứa mô tả, giá rồi append)
Hoặc cách khác: dùng template string và innerHTML để tạo nhanh nội dung HTML 
cho sản phẩm mới, ví dụ:
newItem.innerHTML = `<h3 class="product-name">${name}</h3>
 <p class="product-desc">${desc}</p>
<p class="product-price">Giá: ${price}₫</p>`;
(Chọn phương pháp mà sinh viên thấy thuận tiện, nhưng chú ý tránh nhập trực tiếp 
HTML nếu có dữ liệu nhạy cảm để phòng XSS – trong bài này có thể tạm chấp nhận.)
7. Chèn sản phẩm mới vào danh sách: Lấy phần tử chứa danh sách sản phẩm (ví dụ
sử dụng document.getElementById('product-list')). Thêm phần tử mới vào:
8. Nếu muốn thêm lên đầu: dùng parentElement.insertBefore(newItem, 
parentElement.firstChild).
9. Nếu thêm cuối: dùng parentElement.appendChild(newItem).
10. Ví dụ:
const productList = document.getElementById('product-list');
productList.prepend(newItem); // thêm vào đầu danh sách
11. Cập nhật danh sách sản phẩm cho chức năng tìm kiếm: Nếu ở Bài 3, ta đã lưu 
productItems = document.querySelectorAll('.product-item') lúc đầu, thì khi 
thêm sản phẩm mới, biến productItems (NodeList) sẽ không tự động cập nhật
phần tử mới. Có vài cách xử lý:
12.Cách đơn giản: Sau khi thêm sản phẩm, gọi lại document.querySelectorAll để lấy 
lại danh sách, hoặc chuyển productItems thành mảng và push phần tử mới. Hoặc 
không lưu productItems cố định, mà mỗi lần tìm kiếm thì gọi querySelectorAll để
luôn bao gồm cả sản phẩm mới.
13. Ví dụ, sau khi productList.prepend(newItem), có thể cập nhật:
productItems = document.querySelectorAll('.product-item');
(Nếu khai báo let productItems thay vì const ban đầu, có thể gán lại.)
14. Đóng form và reset: Sau khi thêm sản phẩm thành công:
15.Đặt lại giá trị form: addProductForm.reset(); (hoặc gán "" cho từng field).
16. Ẩn form đi (tương tự như khi nhấn nút "Thêm sản phẩm"): 
addProductForm.style.display = "none";
17. Người dùng lần sau có thể nhấn "Thêm sản phẩm" để mở form trống và nhập tiếp.
18. Nếu có nút "Hủy", gắn sự kiện click cho nút đó để đơn giản là ẩn form và (tuỳ chọn) 
reset nội dung.
19. Thử nghiệm:
20. Nhấn "Thêm sản phẩm", nhập các giá trị khác nhau để kiểm tra validate (bỏ trống 
tên hoặc giá, nhập giá = 0, ...) xem thông báo lỗi có hiện.
21. Khi nhập đúng và nhấn "Thêm", kiểm tra sản phẩm mới xuất hiện đầu danh sách, với 
định dạng giống các sản phẩm cũ.
22. Thử dùng chức năng tìm kiếm để chắc chắn sản phẩm mới có thể được tìm thấy.