Bài tập 5 (Nâng cao): Lưu trữ dữ liệu sản phẩm với LocalStorage
Nâng cấp trang web để các sản phẩm thêm mới không bị mất khi tải lại trang, bằng cách sử
dụng LocalStorage: 
- Mỗi khi thêm sản phẩm (Bài tập 4), sau khi cập nhật giao diện, lưu danh sách sản phẩm 
vào localStorage (có thể lưu dưới dạng chuỗi JSON). Gợi ý: tạo một mảng chứa các đối 
tượng sản phẩm { name, price, desc }, mỗi lần thêm thì push vào mảng rồi 
localStorage.setItem('products', JSON.stringify(mảng)). 
- Khi trang web được tải (load) lần tiếp theo, sử dụng JavaScript để kiểm tra localStorage: -
Nếu có dữ liệu sản phẩm (key 'products'), thì parse JSON và tạo giao diện danh sách sản 
phẩm tương ứng thay vì dùng các sản phẩm mẫu cố định trong HTML. 
- Nếu chưa có, có thể khởi tạo localStorage với các sản phẩm mẫu ban đầu. 
- Với cách làm này, dữ liệu sẽ được lưu trên trình duyệt người dùng. Thử nghiệm bằng cách 
thêm vài sản phẩm, sau đó nhấn F5 (tải lại) và kiểm tra xem sản phẩm đã thêm có được 
hiển thị hay không.