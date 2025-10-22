// ===== BÀI TẬP 3: XỬ LÝ SỰ KIỆN VÀ THAO TÁC DOM =====

// ===== 1. LẤY CÁC PHẦN TỬ DOM =====

// Lấy các phần tử cho chức năng tìm kiếm
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Lấy các phần tử cho chức năng thêm sản phẩm
const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');
const productForm = document.getElementById('productForm');
const cancelBtn = document.getElementById('cancelBtn');

// Lấy container chứa danh sách sản phẩm
const productsGrid = document.querySelector('.products-grid');

// ===== 2. XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM =====

/**
 * Hàm tìm kiếm và lọc sản phẩm theo tên
 */
function searchProducts() {
    // Lấy giá trị tìm kiếm và chuyển về chữ thường
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Lấy tất cả các sản phẩm
    const productItems = document.querySelectorAll('.product-item');
    
    // Duyệt qua từng sản phẩm
    productItems.forEach(function(product) {
        // Lấy tên sản phẩm từ thẻ h3 có class 'product-name'
        const productName = product.querySelector('.product-name');
        
        if (productName) {
            // Chuyển tên sản phẩm về chữ thường để so sánh
            const productNameText = productName.textContent.toLowerCase();
            
            // Kiểm tra xem tên có chứa từ khóa tìm kiếm không
            if (productNameText.includes(searchTerm)) {
                // Nếu có, hiển thị sản phẩm
                product.style.display = '';
            } else {
                // Nếu không, ẩn sản phẩm
                product.style.display = 'none';
            }
        }
    });
}

// Gắn sự kiện click cho nút tìm kiếm
searchBtn.addEventListener('click', searchProducts);

// Gắn sự kiện keyup cho ô nhập tìm kiếm (tìm kiếm khi gõ)
searchInput.addEventListener('keyup', function(event) {
    // Nếu nhấn Enter thì tìm kiếm
    if (event.key === 'Enter') {
        searchProducts();
    } else {
        // Tìm kiếm theo thời gian thực khi gõ
        searchProducts();
    }
});

// ===== 3. XỬ LÝ TOGGLE HIỂN THỊ FORM THÊM SẢN PHẨM =====

/**
 * Hàm toggle (ẩn/hiện) form thêm sản phẩm
 */
function toggleAddProductForm() {
    // Sử dụng classList.toggle để thêm/xóa class 'hidden'
    addProductForm.classList.toggle('hidden');
    
    // Nếu form đang hiện, focus vào ô nhập tên sản phẩm
    if (!addProductForm.classList.contains('hidden')) {
        document.getElementById('productName').focus();
    }
}

// Gắn sự kiện click cho nút "Thêm sản phẩm"
addProductBtn.addEventListener('click', toggleAddProductForm);

// Gắn sự kiện click cho nút "Hủy"
cancelBtn.addEventListener('click', function() {
    // Ẩn form
    addProductForm.classList.add('hidden');
    // Reset form
    productForm.reset();
});

// ===== 4. XỬ LÝ SUBMIT FORM THÊM SẢN PHẨM =====

/**
 * Hàm thêm sản phẩm mới vào danh sách
 */
productForm.addEventListener('submit', function(event) {
    // Ngăn form submit mặc định (tránh reload trang)
    event.preventDefault();
    
    // Lấy dữ liệu từ form
    const productName = document.getElementById('productName').value;
    const productDesc = document.getElementById('productDesc').value;
    const productPrice = document.getElementById('productPrice').value;
    const productImage = document.getElementById('productImage').value || '../Ảnh-product/Nhà-giả-kim.png';
    
    // Tạo card sản phẩm mới
    const newProduct = document.createElement('article');
    newProduct.className = 'card product-item';
    
    // Nội dung HTML cho sản phẩm mới
    newProduct.innerHTML = `
        <div class="media">
            <img src="${productImage}" alt="${productName}">
        </div>
        <div class="card-body">
            <h3 class="product-name">${productName}</h3>
            <p>${productDesc}</p>
            <p class="price"><strong>${parseInt(productPrice).toLocaleString('vi-VN')}₫</strong></p>
        </div>
    `;
    
    // Thêm sản phẩm mới vào grid
    productsGrid.appendChild(newProduct);
    
    // Reset form và ẩn form
    productForm.reset();
    addProductForm.classList.add('hidden');
    
    // Thông báo thành công
    alert('Đã thêm sản phẩm "' + productName + '" thành công!');
});



