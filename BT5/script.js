// ===== BÀI TẬP 5: LƯU TRỮ DỮ LIỆU VỚI LOCALSTORAGE =====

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

// Key cho LocalStorage
const STORAGE_KEY = 'products';

// ===== 2. KHỞI TẠO DỮ LIỆU SẢN PHẨM MẪU =====

/**
 * Danh sách sản phẩm mẫu ban đầu
 */
const defaultProducts = [
    {
        name: 'Nhà giả kim',
        desc: 'Một cuốn tiểu thuyết lôi cuốn về cuộc sống và hành trình tìm kiếm bản thân.',
        price: 120000,
        image: '../Ảnh-product/Nhà-giả-kim.png'
    },
    {
        name: 'Sách Kỹ năng sống',
        desc: 'Hướng dẫn thực tế giúp cải thiện thói quen và nâng cao hiệu suất cá nhân.',
        price: 89000,
        image: '../Ảnh-product/Sách-kỹ-năng-sống.png'
    },
    {
        name: 'Sách Thiếu nhi',
        desc: 'Những câu chuyện nhẹ nhàng, giáo dục, phù hợp cho bé phát triển tư duy và tình cảm.',
        price: 75000,
        image: '../Ảnh-product/Sách-thiếu-nhi.png'
    }
];

// ===== 3. HÀM LÀM VIỆC VỚI LOCALSTORAGE =====

/**
 * Lấy danh sách sản phẩm từ LocalStorage
 * @returns {Array} - Mảng các sản phẩm
 */
function getProductsFromStorage() {
    try {
        // Lấy dữ liệu từ localStorage
        const productsJSON = localStorage.getItem(STORAGE_KEY);
        
        // Nếu có dữ liệu, parse JSON và trả về
        if (productsJSON) {
            return JSON.parse(productsJSON);
        }
        
        // Nếu chưa có dữ liệu, khởi tạo với sản phẩm mẫu
        saveProductsToStorage(defaultProducts);
        return defaultProducts;
    } catch (error) {
        console.error('Lỗi khi đọc dữ liệu từ LocalStorage:', error);
        return defaultProducts;
    }
}

/**
 * Lưu danh sách sản phẩm vào LocalStorage
 * @param {Array} products - Mảng các sản phẩm cần lưu
 */
function saveProductsToStorage(products) {
    try {
        // Chuyển mảng thành chuỗi JSON và lưu vào localStorage
        const productsJSON = JSON.stringify(products);
        localStorage.setItem(STORAGE_KEY, productsJSON);
        console.log('Đã lưu', products.length, 'sản phẩm vào LocalStorage');
    } catch (error) {
        console.error('❌ Lỗi khi lưu dữ liệu vào LocalStorage:', error);
    }
}

/**
 * Thêm một sản phẩm mới vào LocalStorage
 * @param {Object} product - Sản phẩm cần thêm { name, desc, price, image }
 */
function addProductToStorage(product) {
    // Lấy danh sách hiện tại
    const products = getProductsFromStorage();
    
    // Thêm sản phẩm mới vào mảng
    products.push(product);
    
    // Lưu lại vào localStorage
    saveProductsToStorage(products);
}

// ===== 4. HÀM RENDER GIAO DIỆN =====

/**
 * Tạo HTML cho một sản phẩm
 * @param {Object} product - Thông tin sản phẩm
 * @returns {string} - HTML string
 */
function createProductHTML(product) {
    const formattedPrice = parseInt(product.price).toLocaleString('vi-VN');
    const imageUrl = product.image || '../Ảnh-product/Nhà-giả-kim.png';
    
    return `
        <article class="card product-item">
            <div class="media">
                <img src="${imageUrl}" alt="${product.name}">
            </div>
            <div class="card-body">
                <h3 class="product-name">${product.name}</h3>
                <p>${product.desc}</p>
                <p class="price"><strong>${formattedPrice}₫</strong></p>
            </div>
        </article>
    `;
}

/**
 * Render tất cả sản phẩm từ LocalStorage lên giao diện
 */
function renderProducts() {
    // Lấy danh sách sản phẩm từ LocalStorage
    const products = getProductsFromStorage();
    
    // Xóa nội dung cũ
    productsGrid.innerHTML = '';
    
    // Nếu không có sản phẩm nào
    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 2rem;">Chưa có sản phẩm nào. Hãy thêm sản phẩm mới!</p>';
        return;
    }
    
    // Render từng sản phẩm
    products.forEach(product => {
        productsGrid.innerHTML += createProductHTML(product);
    });
    
    console.log('Đã render', products.length, 'sản phẩm lên giao diện');
}

// ===== 5. XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM =====

/**
 * Hàm tìm kiếm và lọc sản phẩm theo tên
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

// ===== 6. XỬ LÝ TOGGLE HIỂN THỊ FORM THÊM SẢN PHẨM =====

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

// ===== 7. HÀM HIỂN THỊ VÀ ẨN THÔNG BÁO LỖI =====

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

// ===== 8. HÀM VALIDATION DỮ LIỆU =====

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

// ===== 9. XỬ LÝ SUBMIT FORM THÊM SẢN PHẨM =====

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
    
    // Tạo đối tượng sản phẩm mới
    const newProduct = {
        name: productName,
        desc: productDesc,
        price: parseInt(productPrice),
        image: productImage || '../Ảnh-product/Nhà-giả-kim.png'
    };
    
    // Lưu sản phẩm vào LocalStorage
    addProductToStorage(newProduct);
    
    // Render lại danh sách sản phẩm (bao gồm sản phẩm mới)
    renderProducts();
    
    // Reset form (xóa hết dữ liệu đã nhập)
    productForm.reset();
    
    // Ẩn form sau khi thêm thành công
    addProductForm.classList.add('hidden');
    
    // Thông báo thành công cho người dùng
    const formattedPrice = parseInt(productPrice).toLocaleString('vi-VN');
    alert('Đã thêm sản phẩm "' + productName + '" thành công!\n\nGiá: ' + formattedPrice + '₫\n\nDữ liệu đã được lưu vào LocalStorage');
    
    // Log thông tin (cho mục đích debug)
    console.log('Sản phẩm mới đã được thêm và lưu vào LocalStorage:', newProduct);
    
    // Scroll đến cuối danh sách (nơi sản phẩm mới được thêm)
    const lastProduct = productsGrid.lastElementChild;
    if (lastProduct) {
        lastProduct.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});

// ===== 10. KHỞI TẠO TRANG KHI LOAD =====

/**
 * Hàm khởi tạo khi trang được load
 */
function initializePage() {
    console.log('Khởi tạo trang...');
    
    // Kiểm tra LocalStorage có hỗ trợ không
    if (typeof(Storage) === 'undefined') {
        console.error('❌ Trình duyệt không hỗ trợ LocalStorage!');
        alert('Trình duyệt của bạn không hỗ trợ LocalStorage. Dữ liệu sẽ không được lưu!');
        return;
    }
    
    // Render sản phẩm từ LocalStorage
    renderProducts();
    
    console.log('Khởi tạo hoàn tất!');
}

// Gọi hàm khởi tạo khi DOM đã load xong
document.addEventListener('DOMContentLoaded', initializePage);

// Hoặc gọi ngay lập tức nếu script ở cuối body
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

