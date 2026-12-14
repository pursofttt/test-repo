document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupModal();
    setupSearch();
    setupDeleteButton();
    setupEditForm();
    setupContactForm();
    setupThemeToggle();
    setupWishlist();
    updateWishlistCount();
});

/* Theme Toggle */
function setupThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    if (!toggle) return;

    const isLight = document.documentElement.classList.contains('light-theme');
    if (icon) icon.innerHTML = isLight ? '&#9728;' : '&#9790;';

    toggle.addEventListener('click', function() {
        document.documentElement.classList.toggle('light-theme');
        const isNowLight = document.documentElement.classList.contains('light-theme');
        localStorage.setItem('theme', isNowLight ? 'light' : 'dark');
        if (icon) icon.innerHTML = isNowLight ? '&#9728;' : '&#9790;';
    });
}

/* Products */
function loadProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    fetch('/api/products')
        .then(response => response.json())
        .then(data => {
            if (data.products.length === 0) {
                grid.innerHTML = '<p class="no-products">No products found. Click "Add New Product" to get started.</p>';
                return;
            }
            grid.innerHTML = data.products.map(product => renderProductCard(product)).join('');
        })
        .catch(error => console.error('Error loading products:', error));
}

function renderProductCard(product) {
    const wishlistBtn = `
        <button class="wishlist-btn" 
                onclick="event.stopPropagation(); toggleWishlist(${product.id}, this)" 
                title="Add to wishlist">
            &#9825;
        </button>
    `;

    return `
        <div class="product-card" onclick="viewProduct(${product.id})" style="position: relative;"
             data-name="${product.name.toLowerCase()}" 
             data-brand="${product.brand.toLowerCase()}" 
             data-category="${product.category.toLowerCase()}" 
             data-price="${product.price}">
            ${wishlistBtn}
            <div class="product-image-placeholder">
                <span>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
            </div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h3>${product.name}</h3>
                <p class="product-price">SGD ${parseFloat(product.price).toFixed(2)}</p>
                <p class="product-category">Category: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
            </div>
        </div>
    `;
}

/* Modal */
function setupModal() {
    const modal = document.getElementById('product-modal');
    const addBtn = document.getElementById('add-product-btn');
    const closeBtn = document.querySelector('.modal-close');
    const cancelBtn = document.getElementById('cancel-btn');
    const form = document.getElementById('product-form');
    
    if (!modal || !addBtn) return;
    
    addBtn.addEventListener('click', () => {
        resetForm();
        modal.classList.remove('hidden');
    });
    
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    cancelBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            price: parseFloat(document.getElementById('product-price').value),
            category: document.getElementById('product-category').value,
            brand: document.getElementById('product-brand').value,
            description: document.getElementById('product-description').value
        };
        
        if (id) {
            updateProduct(parseInt(id), productData);
        } else {
            createProduct(productData);
        }
    });
}

/* Advanced Search */
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const brandFilter = document.getElementById('brand-filter');
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    const clearBtn = document.getElementById('clear-filters');
    
    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (brandFilter) brandFilter.addEventListener('change', filterProducts);
    if (priceMin) priceMin.addEventListener('input', filterProducts);
    if (priceMax) priceMax.addEventListener('input', filterProducts);
    if (clearBtn) clearBtn.addEventListener('click', clearFilters);
}

function clearFilters() {
    const searchInput = document.getElementById('search-input');
    const brandFilter = document.getElementById('brand-filter');
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    
    if (searchInput) searchInput.value = '';
    if (brandFilter) brandFilter.value = '';
    if (priceMin) priceMin.value = '';
    if (priceMax) priceMax.value = '';
    
    filterProducts();
}

function filterProducts() {
    const searchTerm = (document.getElementById('search-input') || {}).value?.toLowerCase() || '';
    const brandFilter = (document.getElementById('brand-filter') || {}).value || '';
    const priceMinVal = parseFloat((document.getElementById('price-min') || {}).value) || 0;
    const priceMaxVal = parseFloat((document.getElementById('price-max') || {}).value) || Infinity;
    
    const cards = document.querySelectorAll('.product-card[data-name]');
    
    cards.forEach(card => {
        const name = card.getAttribute('data-name');
        const brand = card.getAttribute('data-brand');
        const category = card.getAttribute('data-category');
        const price = parseFloat(card.getAttribute('data-price'));
        
        const matchesSearch = !searchTerm || name.includes(searchTerm) || brand.includes(searchTerm) || category.includes(searchTerm);
        const matchesBrand = !brandFilter || brand === brandFilter.toLowerCase();
        const matchesPrice = price >= priceMinVal && price <= priceMaxVal;
        
        card.style.display = (matchesSearch && matchesBrand && matchesPrice) ? '' : 'none';
    });
    
    updateCategoryVisibility();
}

function updateCategoryVisibility() {
    const sections = document.querySelectorAll('.category-section');
    sections.forEach(section => {
        const visibleCards = section.querySelectorAll('.product-card[data-name]');
        let hasVisible = false;
        visibleCards.forEach(card => {
            if (card.style.display !== 'none') hasVisible = true;
        });
        section.style.display = hasVisible ? '' : 'none';
    });
}

/* Delete */
function setupDeleteButton() {
    const deleteBtns = document.querySelectorAll('[data-product-id].btn-danger');
    deleteBtns.forEach(deleteBtn => {
        deleteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-product-id'));
            const productName = this.getAttribute('data-product-name');
            deleteProduct(productId, productName);
        });
    });
}

/* Contact Form */
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully! We will get back to you soon.', 'success');
            contactForm.reset();
        });
    }
}

/* Edit Form */
function setupEditForm() {
    const editForm = document.getElementById('edit-form');
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const productId = parseInt(document.getElementById('product-id').value);
            const productData = {
                name: document.getElementById('name').value,
                price: parseFloat(document.getElementById('price').value),
                category: document.getElementById('category').value,
                brand: document.getElementById('brand').value,
                description: document.getElementById('description').value
            };
            updateProduct(productId, productData);
        });
    }
}

/* CRUD */
function createProduct(productData) {
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('price', productData.price);
    formData.append('category', productData.category);
    formData.append('brand', productData.brand);
    formData.append('description', productData.description);
    
    fetch('/product', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            showNotification(`${productData.name} has been added`, 'success');
            const modal = document.getElementById('product-modal');
            if (modal) modal.classList.add('hidden');
            window.location.href = '/products';
        } else {
            alert('Error creating product');
        }
    })
    .catch(error => console.error('Error:', error));
}

function editProduct(productId) {
    fetch(`/api/products/${productId}`)
        .then(response => response.json())
        .then(product => {
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-brand').value = product.brand;
            document.getElementById('product-description').value = product.description;
            document.getElementById('modal-title').textContent = 'Edit Product';
            document.getElementById('product-modal').classList.remove('hidden');
        })
        .catch(error => console.error('Error:', error));
}

function updateProduct(productId, productData) {
    fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
    })
    .then(response => response.json())
    .then(data => {
        showNotification('Product updated successfully!', 'success');
        const modal = document.getElementById('product-modal');
        if (modal) modal.classList.add('hidden');
        setTimeout(() => {
            window.location.href = '/products';
        }, 500);
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to update product', 'error');
    });
}

function deleteProduct(productId, productName) {
    if (confirm(`Are you sure you want to delete "${productName}"?`)) {
        fetch(`/api/products/${productId}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(data => {
            showNotification('Product has been deleted', 'success');
            setTimeout(() => {
                window.location.href = '/products';
            }, 500);
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Failed to delete product', 'error');
        });
    }
}

/* Wishlist */
function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem('wishlist')) || [];
    } catch {
        return [];
    }
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function isInWishlist(productId) {
    return getWishlist().includes(productId);
}

function toggleWishlist(productId, btn) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        if (btn) {
            btn.classList.remove('active');
            btn.innerHTML = '&#9825;';
            btn.title = 'Add to wishlist';
        }
        showNotification('Removed from wishlist', 'success');
    } else {
        wishlist.push(productId);
        if (btn) {
            btn.classList.add('active');
            btn.innerHTML = '&#10084;';
            btn.title = 'Remove from wishlist';
        }
        showNotification('Added to wishlist!', 'success');
    }
    
    saveWishlist(wishlist);
}

function updateWishlistCount() {
    const countEl = document.getElementById('wishlist-count');
    if (countEl) {
        countEl.textContent = getWishlist().length;
    }
}

function setupWishlist() {
    // Only run on wishlist page
    const wishlistGrid = document.getElementById('wishlist-grid');
    if (!wishlistGrid) return;
    
    loadWishlistPage();
}

function loadWishlistPage() {
    const wishlistGrid = document.getElementById('wishlist-grid');
    if (!wishlistGrid) return;
    
    const wishlist = getWishlist();
    if (wishlist.length === 0) {
        wishlistGrid.innerHTML = `
            <div class="wishlist-empty">
                <h2>Your wishlist is empty</h2>
                <p>Browse our products and click the heart icon to add items to your wishlist.</p>
                <a href="/products" class="btn btn-primary" style="margin-top: 1rem;">Browse Products</a>
            </div>
        `;
        return;
    }
    
    fetch('/api/products')
        .then(response => response.json())
        .then(data => {
            const wishlistProducts = data.products.filter(p => wishlist.includes(p.id));
            if (wishlistProducts.length === 0) {
                wishlistGrid.innerHTML = `
                    <div class="wishlist-empty">
                        <h2>Your wishlist is empty</h2>
                        <p>Browse our products and click the heart icon to add items to your wishlist.</p>
                        <a href="/products" class="btn btn-primary" style="margin-top: 1rem;">Browse Products</a>
                    </div>
                `;
                return;
            }
            
            wishlistGrid.innerHTML = wishlistProducts.map(product => `
                <div class="product-card" onclick="viewProduct(${product.id})" style="position: relative;">
                    <button class="wishlist-btn active" 
                            onclick="event.stopPropagation(); removeFromWishlist(${product.id}, this)" 
                            title="Remove from wishlist">
                        &#10084;
                    </button>
                    <div class="product-image-placeholder">
                        <span>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
                    </div>
                    <div class="product-info">
                        <span class="product-brand">${product.brand}</span>
                        <h3>${product.name}</h3>
                        <p class="product-price">SGD ${parseFloat(product.price).toFixed(2)}</p>
                        <p class="product-category">Category: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                    </div>
                </div>
            `).join('');
        })
        .catch(error => console.error('Error loading wishlist:', error));
}

function removeFromWishlist(productId, btn) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        saveWishlist(wishlist);
        showNotification('Removed from wishlist', 'success');
        loadWishlistPage();
    }
}

/* Notifications */
function showNotification(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function viewProduct(productId) {
    window.location.href = `/product/${productId}`;
}

function resetForm() {
    document.getElementById('product-id').value = '';
    document.getElementById('product-name').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('product-category').value = '';
    document.getElementById('product-brand').value = '';
    document.getElementById('product-description').value = '';
    document.getElementById('modal-title').textContent = 'Add New Product';
}