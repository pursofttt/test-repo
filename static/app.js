document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupModal();
    setupSearch();
    setupDeleteButton();
    setupEditForm();
    setupContactForm();
});

function loadProducts() {
    fetch('/api/products')
        .then(response => response.json())
        .then(data => {
            const grid = document.getElementById('products-grid');
            if (!grid) return;
            
            if (data.products.length === 0) {
                grid.innerHTML = '<p class="no-products">No products found. Click "Add New Product" to get started.</p>';
                return;
            }
            
            grid.innerHTML = data.products.map(product => `
                <div class="product-card" onclick="viewProduct(${product.id})">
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
        .catch(error => console.error('Error loading products:', error));
}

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

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const categoryFilter = document.getElementById('category-filter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', filterProducts);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
}

function setupDeleteButton() {
    const deleteBtn = document.querySelector('[data-product-id]');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            const productName = this.getAttribute('data-product-name');
            deleteProduct(productId, productName);
        });
    }
}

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

function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        const brand = card.querySelector('.product-brand').textContent.toLowerCase();
        const cardCategory = card.querySelector('.product-category').textContent.toLowerCase();
        
        const matchesSearch = !searchTerm || name.includes(searchTerm) || brand.includes(searchTerm) || cardCategory.includes(searchTerm);
        const matchesCategory = !category || cardCategory.includes(category.toLowerCase());
        
        card.style.display = (matchesSearch && matchesCategory) ? 'block' : 'none';
    });
}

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
            document.getElementById('product-modal').classList.add('hidden');
            window.location.href = '/';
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
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to update product', 'error');
    });
}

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

function deleteProduct(productId, productName) {
    if (confirm(`Are you sure you want to delete "${productName}"?`)) {
        fetch(`/api/products/${productId}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(data => {
            showNotification('Product has been deleted', 'success');
            setTimeout(() => {
                window.location.href = '/';
            }, 500);
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Failed to delete product', 'error');
        });
    }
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