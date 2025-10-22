// ===== BÀI TẬP 4: TÍCH HỢP TOÀN BỘ - FORM ĐĂNG KÝ SẢN PHẨM MỚI =====

// ===== 1. LẤY CÁC PHẦN TỬ DOM =====

// Lấy các phần tử cho chức năng tìm kiếm
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Lấy các phần tử cho chức năng thêm sản phẩm
const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');
const productForm = document.getElementById('productForm');
const cancelBtn = document.getElementById('cancelBtn');

// Lấy phần tử thông báo lỗi
const errorMsg = document.getElementById('errorMsg');

// Lấy container chứa danh sách sản phẩm
const productsGrid = document.querySelector('.products-grid');

// ===== 2. XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM =====

/**
 * Hàm tìm kiếm và lọc sản phẩm theo tên
 * Lưu ý: Query lại mỗi lần để bao gồm cả sản phẩm mới thêm
 */
function searchProducts() {
    // Lấy giá trị tìm kiếm và chuyển về chữ thường
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Lấy tất cả các sản phẩm (bao gồm cả sản phẩm mới thêm)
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

// Gắn sự kiện keyup cho ô nhập tìm kiếm (tìm kiếm theo thời gian thực)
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
    
    // Ẩn thông báo lỗi khi mở form
    hideError();
    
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
    // Ẩn thông báo lỗi
    hideError();
});

// ===== 4. HÀM HIỂN THỊ VÀ ẨN THÔNG BÁO LỖI =====

/**
 * Hiển thị thông báo lỗi
 * @param {string} message - Nội dung thông báo lỗi
 */
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
}

/**
 * Ẩn thông báo lỗi
 */
function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.add('hidden');
}

// ===== 5. HÀM VALIDATION DỮ LIỆU =====

/**
 * Validate dữ liệu form trước khi thêm sản phẩm
 * @param {string} name - Tên sản phẩm
 * @param {string} desc - Mô tả sản phẩm
 * @param {string} price - Giá sản phẩm
 * @returns {Object} - { isValid: boolean, errorMessage: string }
 */
function validateProductData(name, desc, price) {
    // 1. Kiểm tra tên sản phẩm không được rỗng
    if (name === '') {
        return {
            isValid: false,
            errorMessage: '❌ Vui lòng nhập tên sản phẩm!'
        };
    }

    // 2. Kiểm tra tên sản phẩm không quá ngắn (tối thiểu 3 ký tự)
    if (name.length < 3) {
        return {
            isValid: false,
            errorMessage: '❌ Tên sản phẩm phải có ít nhất 3 ký tự!'
        };
    }

    // 3. Kiểm tra mô tả không được rỗng
    if (desc === '') {
        return {
            isValid: false,
            errorMessage: '❌ Vui lòng nhập mô tả sản phẩm!'
        };
    }

    // 4. Kiểm tra mô tả không quá ngắn (tối thiểu 10 ký tự)
    if (desc.length < 10) {
        return {
            isValid: false,
            errorMessage: '❌ Mô tả sản phẩm phải có ít nhất 10 ký tự!'
        };
    }

    // 5. Kiểm tra giá không được rỗng
    if (price === '') {
        return {
            isValid: false,
            errorMessage: '❌ Vui lòng nhập giá sản phẩm!'
        };
    }

    // 6. Kiểm tra giá phải là số hợp lệ
    const priceNumber = Number(price);
    if (isNaN(priceNumber)) {
        return {
            isValid: false,
            errorMessage: '❌ Giá sản phẩm phải là số hợp lệ!'
        };
    }

    // 7. Kiểm tra giá phải lớn hơn 0
    if (priceNumber <= 0) {
        return {
            isValid: false,
            errorMessage: '❌ Giá sản phẩm phải lớn hơn 0!'
        };
    }

    // 8. Kiểm tra giá không quá lớn (tối đa 100 triệu)
    if (priceNumber > 100000000) {
        return {
            isValid: false,
            errorMessage: '❌ Giá sản phẩm không được vượt quá 100.000.000₫!'
        };
    }

    // Tất cả đều hợp lệ
    return {
        isValid: true,
        errorMessage: ''
    };
}

// ===== 6. XỬ LÝ SUBMIT FORM THÊM SẢN PHẨM =====

/**
 * Hàm xử lý khi submit form thêm sản phẩm
 */
productForm.addEventListener('submit', function(event) {
    // Ngăn form submit mặc định (tránh reload trang)
    event.preventDefault();
    
    // Ẩn thông báo lỗi cũ (nếu có)
    hideError();
    
    // Lấy dữ liệu từ form và trim (loại bỏ khoảng trắng thừa)
    const productName = document.getElementById('productName').value.trim();
    const productDesc = document.getElementById('productDesc').value.trim();
    const productPrice = document.getElementById('productPrice').value.trim();
    const productImage = document.getElementById('productImage').value.trim();
    
    // Validate dữ liệu
    const validation = validateProductData(productName, productDesc, productPrice);
    
    // Nếu dữ liệu không hợp lệ, hiển thị lỗi và dừng lại
    if (!validation.isValid) {
        showError(validation.errorMessage);
        return; // Dừng hàm, không thêm sản phẩm
    }
    
    // ===== DỮ LIỆU HỢP LỆ - TIẾN HÀNH THÊM SẢN PHẨM =====
    
    // Tạo phần tử article mới cho sản phẩm
    const newProduct = document.createElement('article');
    newProduct.className = 'card product-item'; // Quan trọng: phải có class 'product-item' để tìm kiếm
    
    // Xác định URL hình ảnh (dùng ảnh mặc định nếu không có)
    const imageUrl = productImage || '../Ảnh-product/Nhà-giả-kim.png';
    
    // Chuyển giá sang số và định dạng theo kiểu Việt Nam (có dấu phân cách)
    const formattedPrice = parseInt(productPrice).toLocaleString('vi-VN');
    
    // Tạo nội dung HTML cho sản phẩm mới (sử dụng template string)
    newProduct.innerHTML = `
        <div class="media">
            <img src="${imageUrl}" alt="${productName}">
        </div>
        <div class="card-body">
            <h3 class="product-name">${productName}</h3>
            <p>${productDesc}</p>
            <p class="price"><strong>${formattedPrice}₫</strong></p>
        </div>
    `;
    
    // Thêm sản phẩm mới vào CUỐI danh sách
    productsGrid.appendChild(newProduct);
    
    // Hoặc nếu muốn thêm vào ĐẦU danh sách, dùng:
    // productsGrid.prepend(newProduct);
    
    // Reset form (xóa hết dữ liệu đã nhập)
    productForm.reset();
    
    // Ẩn form sau khi thêm thành công
    addProductForm.classList.add('hidden');
    
    // Thông báo thành công cho người dùng
    alert('Đã thêm sản phẩm "' + productName + '" thành công!\n\nGiá: ' + formattedPrice + '₫');
    
    // Scroll xuống sản phẩm vừa thêm (smooth scroll)
    newProduct.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Log thông tin (cho mục đích debug)
    console.log('Sản phẩm mới đã được thêm:', {
        name: productName,
        price: formattedPrice + '₫',
        desc: productDesc,
        image: imageUrl
    });
});

