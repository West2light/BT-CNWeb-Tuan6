// ===== BÀI TẬP 6: HIỆU ỨNG NÂNG CAO VỚI JAVASCRIPT =====

// ===== 1. LẤY CÁC PHẦN TỬ DOM =====

// Lấy các phần tử cho chức năng tìm kiếm và lọc
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');

// Lấy các phần tử cho chức năng thêm sản phẩm
const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');
const productForm = document.getElementById('productForm');
const cancelBtn = document.getElementById('cancelBtn');

// Lấy phần tử thông báo lỗi
const errorMsg = document.getElementById('errorMsg');

// Lấy container chứa danh sách sản phẩm
const productsGrid = document.querySelector('.products-grid');

// Lấy các phần tử modal
const productModal = document.getElementById('productModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Key cho LocalStorage
const STORAGE_KEY = 'products';

// Biến lưu trữ dữ liệu sản phẩm hiện tại
let currentProducts = [];

// ===== 2. FETCH API - LOAD DỮ LIỆU TỪ products.json =====

/**
 * Load dữ liệu sản phẩm từ file JSON sử dụng Fetch API và async/await
 */
async function loadProductsFromJSON() {
    try {
        console.log('Đang tải dữ liệu từ products.json...');
        
        // Fetch dữ liệu từ file JSON
        const response = await fetch('./products.json');
        
        // Kiểm tra response có thành công không
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse JSON
        const products = await response.json();
        
        console.log('Đã tải thành công', products.length, 'sản phẩm từ JSON');
        
        return products;
    } catch (error) {
        console.error('Lỗi khi tải dữ liệu từ JSON:', error);
        console.log('Sử dụng dữ liệu mặc định');
        
        // Fallback: Trả về dữ liệu mặc định
        return getDefaultProducts();
    }
}

/**
 * Dữ liệu sản phẩm mặc định (fallback)
 */
function getDefaultProducts() {
    return [
        {
            id: 1,
            name: 'Nhà giả kim',
            desc: 'Một cuốn tiểu thuyết lôi cuốn về cuộc sống và hành trình tìm kiếm bản thân.',
            price: 120000,
            category: 'Tiểu thuyết',
            image: '../Ảnh-product/Nhà-giả-kim.png'
        },
        {
            id: 2,
            name: 'Sách Kỹ năng sống',
            desc: 'Hướng dẫn thực tế giúp cải thiện thói quen và nâng cao hiệu suất cá nhân.',
            price: 89000,
            category: 'Kỹ năng sống',
            image: '../Ảnh-product/Sách-kỹ-năng-sống.png'
        },
        {
            id: 3,
            name: 'Sách Thiếu nhi',
            desc: 'Những câu chuyện nhẹ nhàng, giáo dục, phù hợp cho bé phát triển tư duy và tình cảm.',
            price: 75000,
            category: 'Thiếu nhi',
            image: '../Ảnh-product/Sách-thiếu-nhi.png'
        }
    ];
}

// ===== 3. HÀM LÀM VIỆC VỚI LOCALSTORAGE =====

/**
 * Lấy danh sách sản phẩm từ LocalStorage
 */
function getProductsFromStorage() {
    try {
        const productsJSON = localStorage.getItem(STORAGE_KEY);
        
        if (productsJSON) {
            return JSON.parse(productsJSON);
        }
        
        return null;
    } catch (error) {
        console.error('❌ Lỗi khi đọc LocalStorage:', error);
        return null;
    }
}

/**
 * Lưu danh sách sản phẩm vào LocalStorage
 */
function saveProductsToStorage(products) {
    try {
        const productsJSON = JSON.stringify(products);
        localStorage.setItem(STORAGE_KEY, productsJSON);
        console.log('Đã lưu', products.length, 'sản phẩm vào LocalStorage');
    } catch (error) {
        console.error('❌Lỗi khi lưu LocalStorage:', error);
    }
}

/**
 * Xóa một sản phẩm khỏi LocalStorage
 */
async function deleteProductFromStorage(productId) {
    // Giả lập async operation (có thể là API call trong thực tế)
    return new Promise((resolve) => {
        setTimeout(() => {
            const products = currentProducts.filter(p => p.id !== productId);
            saveProductsToStorage(products);
            currentProducts = products;
            resolve(true);
        }, 300); // Delay nhỏ để thấy loading effect
    });
}

// ===== 4. HÀM RENDER GIAO DIỆN =====

/**
 * Tạo HTML cho một sản phẩm với nút xóa
 */
function createProductHTML(product) {
    const formattedPrice = parseInt(product.price).toLocaleString('vi-VN');
    const imageUrl = product.image || '../Ảnh-product/Nhà-giả-kim.png';
    
    return `
        <article class="card product-item" data-id="${product.id}" data-price="${product.price}" data-name="${product.name.toLowerCase()}">
            <button class="delete-btn" onclick="handleDeleteProduct(${product.id}, event)" title="Xóa sản phẩm">×</button>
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
 * Render tất cả sản phẩm lên giao diện
 */
function renderProducts(products = currentProducts) {
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 2rem;">Không tìm thấy sản phẩm nào</p>';
        return;
    }
    
    products.forEach(product => {
        productsGrid.innerHTML += createProductHTML(product);
    });
    
    // Gắn sự kiện click cho các card để xem chi tiết
    attachProductClickEvents();
    
    console.log('Đã render', products.length, 'sản phẩm');
}

// ===== 5. LỌC VÀ SẮP XẾP SẢN PHẨM =====

/**
 * Lọc sản phẩm theo nhiều tiêu chí
 */
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const priceRange = priceFilter.value;
    
    let filtered = [...currentProducts];
    
    // Lọc theo tên
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.desc.toLowerCase().includes(searchTerm)
        );
    }
    
    // Lọc theo khoảng giá
    if (priceRange !== 'all') {
        if (priceRange === '200000') {
            filtered = filtered.filter(p => p.price >= 200000);
        } else {
            const [min, max] = priceRange.split('-').map(Number);
            filtered = filtered.filter(p => p.price >= min && p.price < max);
        }
    }
    
    return filtered;
}

/**
 * Sắp xếp sản phẩm
 */
function sortProducts(products) {
    const sortValue = sortSelect.value;
    const sorted = [...products];
    
    switch (sortValue) {
        case 'name-asc':
            sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
            break;
        case 'name-desc':
            sorted.sort((a, b) => b.name.localeCompare(a.name, 'vi'));
            break;
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        default:
            // Mặc định - không sắp xếp
            break;
    }
    
    return sorted;
}

/**
 * Áp dụng lọc và sắp xếp, sau đó render
 */
function applyFiltersAndSort() {
    let products = filterProducts();
    products = sortProducts(products);
    renderProducts(products);
}

// Gắn sự kiện cho bộ lọc và sắp xếp
searchInput.addEventListener('input', applyFiltersAndSort);
searchBtn.addEventListener('click', applyFiltersAndSort);
priceFilter.addEventListener('change', applyFiltersAndSort);
sortSelect.addEventListener('change', applyFiltersAndSort);

// ===== 6. XÓA SẢN PHẨM VỚI ASYNC/AWAIT =====

/**
 * Xóa sản phẩm với confirmation
 */
async function handleDeleteProduct(productId, event) {
    // Ngăn sự kiện click lan truyền đến card (tránh mở modal)
    event.stopPropagation();
    
    const product = currentProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    // Xác nhận xóa
    const confirmed = confirm(`Bạn có chắc muốn xóa sản phẩm "${product.name}"?`);
    
    if (!confirmed) return;
    
    try {
        // Hiển thị loading (có thể thêm spinner)
        console.log('Đang xóa sản phẩm...');
        
        // Xóa sản phẩm (async operation)
        await deleteProductFromStorage(productId);
        
        // Reset filter và sort về mặc định sau khi xóa
        searchInput.value = '';
        priceFilter.value = 'all';
        sortSelect.value = 'default';
        
        // Render lại TẤT CẢ sản phẩm còn lại (không áp dụng filter)
        renderProducts(currentProducts);
        
        // Thông báo thành công
        alert(`Đã xóa sản phẩm "${product.name}" thành công!`);
        
        console.log('Xóa thành công');
    } catch (error) {
        console.error('❌ Lỗi khi xóa:', error);
        alert('❌ Có lỗi xảy ra khi xóa sản phẩm!');
    }
}

// Đưa hàm ra global scope để onclick có thể gọi
window.handleDeleteProduct = handleDeleteProduct;

// ===== 7. MODAL CHI TIẾT SẢN PHẨM =====

/**
 * Hiển thị modal chi tiết sản phẩm
 */
function showProductDetail(product) {
    // Cập nhật nội dung modal
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalPrice').textContent = parseInt(product.price).toLocaleString('vi-VN') + '₫';
    document.getElementById('modalDesc').textContent = product.desc;
    
    // Hiển thị modal với animation
    productModal.classList.remove('hidden');
    setTimeout(() => {
        productModal.classList.add('show');
    }, 10);
}

/**
 * Ẩn modal
 */
function hideProductDetail() {
    productModal.classList.remove('show');
    setTimeout(() => {
        productModal.classList.add('hidden');
    }, 300);
}

/**
 * Gắn sự kiện click cho các card sản phẩm
 */
function attachProductClickEvents() {
    const cards = document.querySelectorAll('.product-item');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Không mở modal nếu click vào nút xóa
            if (e.target.classList.contains('delete-btn')) return;
            
            const productId = parseInt(this.dataset.id);
            const product = currentProducts.find(p => p.id === productId);
            
            if (product) {
                showProductDetail(product);
            }
        });
    });
}

// Gắn sự kiện đóng modal
modalClose.addEventListener('click', hideProductDetail);
modalCloseBtn.addEventListener('click', hideProductDetail);
modalOverlay.addEventListener('click', hideProductDetail);

// Đóng modal khi nhấn ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModal.classList.contains('show')) {
        hideProductDetail();
    }
});

// ===== 8. HIỆU ỨNG TOGGLE FORM VỚI SLIDE ANIMATION =====

/**
 * Toggle form với hiệu ứng slide
 */
function toggleAddProductForm() {
    hideError();
    
    if (addProductForm.classList.contains('show')) {
        // Đóng form
        addProductForm.classList.remove('show');
        // Thêm lại hidden sau khi animation kết thúc
        setTimeout(() => {
            addProductForm.classList.add('hidden');
        }, 500);
    } else {
        // Mở form - Xóa hidden trước, sau đó add show
        addProductForm.classList.remove('hidden');
        setTimeout(() => {
            addProductForm.classList.add('show');
            // Focus vào input sau khi animation bắt đầu
            setTimeout(() => {
                document.getElementById('productName').focus();
            }, 100);
        }, 10);
    }
}

addProductBtn.addEventListener('click', toggleAddProductForm);

cancelBtn.addEventListener('click', function() {
    addProductForm.classList.remove('show');
    setTimeout(() => {
        addProductForm.classList.add('hidden');
    }, 500);
    productForm.reset();
    hideError();
});

// ===== 9. HÀM HIỂN THỊ VÀ ẨN THÔNG BÁO LỖI =====

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
}

function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.add('hidden');
}

// ===== 10. VALIDATION =====

function validateProductData(name, desc, price) {
    if (name === '') {
        return { isValid: false, errorMessage: '❌ Vui lòng nhập tên sản phẩm!' };
    }
    
    if (name.length < 3) {
        return { isValid: false, errorMessage: '❌ Tên sản phẩm phải có ít nhất 3 ký tự!' };
    }
    
    if (desc === '') {
        return { isValid: false, errorMessage: '❌ Vui lòng nhập mô tả sản phẩm!' };
    }
    
    if (desc.length < 10) {
        return { isValid: false, errorMessage: '❌ Mô tả sản phẩm phải có ít nhất 10 ký tự!' };
    }
    
    if (price === '') {
        return { isValid: false, errorMessage: '❌ Vui lòng nhập giá sản phẩm!' };
    }
    
    const priceNumber = Number(price);
    if (isNaN(priceNumber)) {
        return { isValid: false, errorMessage: '❌ Giá sản phẩm phải là số hợp lệ!' };
    }
    
    if (priceNumber <= 0) {
        return { isValid: false, errorMessage: '❌ Giá sản phẩm phải lớn hơn 0!' };
    }
    
    if (priceNumber > 100000000) {
        return { isValid: false, errorMessage: '❌ Giá sản phẩm không được vượt quá 100.000.000₫!' };
    }
    
    return { isValid: true, errorMessage: '' };
}

// ===== 11. XỬ LÝ SUBMIT FORM THÊM SẢN PHẨM =====

productForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    hideError();
    
    const productName = document.getElementById('productName').value.trim();
    const productDesc = document.getElementById('productDesc').value.trim();
    const productPrice = document.getElementById('productPrice').value.trim();
    const productImage = document.getElementById('productImage').value.trim();
    
    const validation = validateProductData(productName, productDesc, productPrice);
    
    if (!validation.isValid) {
        showError(validation.errorMessage);
        return;
    }
    
    // Tạo ID mới (max ID + 1)
    const maxId = currentProducts.length > 0 
        ? Math.max(...currentProducts.map(p => p.id)) 
        : 0;
    
    const newProduct = {
        id: maxId + 1,
        name: productName,
        desc: productDesc,
        price: parseInt(productPrice),
        category: 'Khác',
        image: productImage || '../Ảnh-product/Nhà-giả-kim.png'
    };
    
    // Thêm vào danh sách hiện tại
    currentProducts.push(newProduct);
    
    // Lưu vào LocalStorage
    saveProductsToStorage(currentProducts);
    
    // Render lại
    applyFiltersAndSort();
    
    // Reset form và ẩn
    productForm.reset();
    addProductForm.classList.remove('show');
    setTimeout(() => {
        addProductForm.classList.add('hidden');
    }, 500);
    
    const formattedPrice = parseInt(productPrice).toLocaleString('vi-VN');
    alert(`Đã thêm sản phẩm "${productName}" thành công!\n\nGiá: ${formattedPrice}₫`);
    
    console.log('Đã thêm sản phẩm:', newProduct);
});

// ===== 12. KHỞI TẠO TRANG =====

/**
 * Khởi tạo trang với async/await
 */
async function initializePage() {
    console.log('Khởi tạo trang...');
    
    // Kiểm tra LocalStorage
    if (typeof(Storage) === 'undefined') {
        console.error('❌ Trình duyệt không hỗ trợ LocalStorage!');
        alert('Trình duyệt của bạn không hỗ trợ LocalStorage!');
        return;
    }
    
    // Kiểm tra có dữ liệu trong LocalStorage không
    let products = getProductsFromStorage();
    
    if (!products) {
        console.log('LocalStorage trống, đang tải từ products.json...');
        // Load từ JSON nếu chưa có dữ liệu
        products = await loadProductsFromJSON();
        // Lưu vào LocalStorage
        saveProductsToStorage(products);
    } else {
        console.log('Đã tải', products.length, 'sản phẩm từ LocalStorage');
    }
    
    // Lưu vào biến global
    currentProducts = products;
    
    // Render sản phẩm
    renderProducts(currentProducts);
    
    // console.log(' Khởi tạo hoàn tất!');
    // console.log(' Tính năng:');
    // console.log('    Tìm kiếm theo tên/mô tả');
    // console.log('    Lọc theo khoảng giá');
    // console.log('    Sắp xếp theo tên/giá');
    // console.log('    Xóa sản phẩm');
    // console.log('    Xem chi tiết sản phẩm');
    // console.log('    Hiệu ứng animations');
    // console.log('    Fetch API với async/await');
}

// Gọi hàm khởi tạo khi DOM load xong
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}
