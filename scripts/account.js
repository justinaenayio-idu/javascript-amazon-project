// CART INTEGRATION
// Step 1: Load cart from localStorage
function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart'));
    
    if (!cart) {
        cart = [{
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 2,
            deliveryOptionsId: "1"
        }, {
            productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity: 1,
            deliveryOptionsId: '2'
        }];
    }
    
    return cart;
}

// Step 2: Calculate total cart quantity
function calculateCartQuantity() {
    const cart = loadCart();
    let cartQuantity = 0;
    
    cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });
    
    return cartQuantity;
}

// Step 3: Update cart display in header
function updateCartDisplay() {
    const cartButton = document.querySelector('.cart-btn');
    if (cartButton) {
        const cartQuantity = calculateCartQuantity();
        cartButton.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cartQuantity})`;
    }
}

// Step 4: Navigate to cart page
function goToCart() {
    window.location.href = 'checkout.html'; // or 'cart.html' depending on your file name
}

// Step 5: Navigate to orders page
function goToOrders() {
    window.location.href = 'orders.html';
}

// Step 6: Navigate to tracking page
function goToTracking() {
    window.location.href = 'tracking.html';
}

// Step 7: Navigate to wishlist page
function goToWishlist() {
    window.location.href = 'wishlist.html'; // or whatever your wishlist page is called
}

// Step 8: Navigate to account profile page
function goToProfile() {
    window.location.href = 'profile.html'; // or 'account-profile.html' depending on your file
}

// PAYMENT METHODS DATA
// Step 9: Initialize payment methods data
let paymentMethods = [
    {
        id: 1,
        type: 'visa',
        lastFour: '4321',
        expiry: '08/2026',
        isDefault: true,
        holderName: 'John Doe'
    },
    {
        id: 2,
        type: 'mastercard',
        lastFour: '8765',
        expiry: '05/2025',
        isDefault: false,
        holderName: 'John Doe'
    }
];

// Step 2: Initialize addresses data
let addresses = [
    {
        id: 1,
        label: 'Home',
        fullName: 'John Doe',
        street: '123 Main Street, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States',
        phone: '(555) 123-4567',
        isDefault: true
    },
    {
        id: 2,
        label: 'Office',
        fullName: 'John Doe',
        street: '456 Business Ave, Suite 200',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'United States',
        phone: '(555) 987-6543',
        isDefault: false
    }
];

// PAYMENT METHODS FUNCTIONS

// Step 10: Open add payment modal
function openAddPaymentModal() {
    document.getElementById('addPaymentModal').classList.add('active');
    document.getElementById('cardFields').style.display = 'block';
}

// Step 11: Close add payment modal
function closeAddPaymentModal() {
    document.getElementById('addPaymentModal').classList.remove('active');
    document.getElementById('addPaymentForm').reset();
}

// Step 12: Update form fields based on payment type
function updatePaymentFormFields() {
    const paymentType = document.getElementById('paymentType').value;
    const cardFields = document.getElementById('cardFields');
    
    if (paymentType === 'paypal') {
        cardFields.style.display = 'none';
    } else {
        cardFields.style.display = 'block';
    }
}

// Step 13: Add new payment method
function addPaymentMethod(event) {
    event.preventDefault();
    
    const paymentType = document.getElementById('paymentType').value;
    const cardNumber = document.getElementById('cardNumber').value;
    const cardName = document.getElementById('cardName').value;
    const expiryDate = document.getElementById('expiryDate').value;
    
    const newPayment = {
        id: Date.now(),
        type: paymentType,
        lastFour: cardNumber.slice(-4),
        expiry: expiryDate,
        isDefault: false,
        holderName: cardName
    };
    
    paymentMethods.push(newPayment);
    renderPaymentMethods();
    closeAddPaymentModal();
    showNotification('Payment method added successfully!');
}

// Step 14: Render payment methods
function renderPaymentMethods() {
    const container = document.querySelector('.payment-methods');
    if (!container) return;
    
    // Clear existing content except the add button
    const addButton = container.querySelector('.add-payment-btn');
    container.innerHTML = '';
    
    // Render each payment method
    paymentMethods.forEach(method => {
        const paymentCard = createPaymentCard(method);
        container.appendChild(paymentCard);
    });
    
    // Add the button back
    if (addButton) {
        container.appendChild(addButton);
    }
}

// Step 15: Create payment card element
function createPaymentCard(method) {
    const card = document.createElement('div');
    card.className = `payment-card ${method.isDefault ? 'payment-default' : ''}`;
    
    const iconClass = getPaymentIconClass(method.type);
    
    card.innerHTML = `
        <i class="${iconClass} payment-icon"></i>
        <div>
            <h4>${capitalizeFirst(method.type)} ending in ${method.lastFour}</h4>
            <p>Expires ${method.expiry}</p>
        </div>
        ${method.isDefault ? '<span class="payment-badge badge-default">Default</span>' : ''}
        <div class="payment-actions">
            ${!method.isDefault ? `
                <button class="action-btn" onclick="setDefaultPayment(${method.id})">
                    <i class="fas fa-star"></i> Set Default
                </button>
            ` : ''}
            <button class="action-btn" onclick="editPayment(${method.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="action-btn delete-btn" onclick="deletePaymentConfirm(${method.id})">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;
    
    return card;
}

// Step 16: Get payment icon class
function getPaymentIconClass(type) {
    const icons = {
        'visa': 'fab fa-cc-visa',
        'mastercard': 'fab fa-cc-mastercard',
        'amex': 'fab fa-cc-amex',
        'paypal': 'fab fa-paypal'
    };
    return icons[type] || 'fas fa-credit-card';
}

// Step 17: Set default payment
function setDefaultPayment(id) {
    paymentMethods.forEach(method => method.isDefault = false);
    const method = paymentMethods.find(m => m.id === id);
    if (method) {
        method.isDefault = true;
        renderPaymentMethods();
        showNotification('Default payment method updated!');
    }
}

// Step 18: Edit payment (placeholder)
function editPayment(id) {
    showNotification('Edit payment feature - coming soon!');
    console.log('Edit payment:', id);
}

// Step 19: Delete payment confirmation
function deletePaymentConfirm(id) {
    if (paymentMethods.length === 1) {
        showNotification('You must have at least one payment method');
        return;
    }
    
    if (confirm('Are you sure you want to remove this payment method?')) {
        paymentMethods = paymentMethods.filter(m => m.id !== id);
        
        // If deleted the default, make the first one default
        if (!paymentMethods.some(m => m.isDefault)) {
            paymentMethods[0].isDefault = true;
        }
        
        renderPaymentMethods();
        showNotification('Payment method removed');
    }
}

// ADDRESS FUNCTIONS

// Step 20: Open add address modal
function openAddAddressModal() {
    document.getElementById('addAddressModal').classList.add('active');
}

// Step 21: Close add address modal
function closeAddAddressModal() {
    document.getElementById('addAddressModal').classList.remove('active');
    document.getElementById('addAddressForm').reset();
}

// Step 22: Add new address
function addAddress(event) {
    event.preventDefault();
    
    const newAddress = {
        id: Date.now(),
        label: document.getElementById('addressLabel').value,
        fullName: document.getElementById('fullName').value,
        street: document.getElementById('streetAddress').value,
        apartment: document.getElementById('apartment').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipCode: document.getElementById('zipCode').value,
        country: document.getElementById('country').value,
        phone: document.getElementById('phoneNumber').value,
        isDefault: false
    };
    
    addresses.push(newAddress);
    renderAddresses();
    closeAddAddressModal();
    showNotification('Address added successfully!');
}

// Step 23: Render addresses
function renderAddresses() {
    const container = document.querySelector('.address-grid');
    if (!container) return;
    
    // Clear existing content except the add button
    const addButton = container.querySelector('.add-address-btn');
    container.innerHTML = '';
    
    // Render each address
    addresses.forEach(address => {
        const addressCard = createAddressCard(address);
        container.appendChild(addressCard);
    });
    
    // Add the button back
    if (addButton) {
        container.appendChild(addButton);
    }
}

// Step 24: Create address card element
function createAddressCard(address) {
    const card = document.createElement('div');
    card.className = `address-card ${address.isDefault ? 'address-default' : ''}`;
    
    const fullStreet = address.apartment 
        ? `${address.street}, ${address.apartment}` 
        : address.street;
    
    card.innerHTML = `
        <div class="address-header">
            <h4>${address.label}</h4>
            ${address.isDefault ? '<span class="address-badge">Default</span>' : ''}
        </div>
        <p>${address.fullName}</p>
        <p>${fullStreet}</p>
        <p>${address.city}, ${address.state} ${address.zipCode}</p>
        <p>${address.country}</p>
        <p>Phone: ${address.phone}</p>
        <div class="address-actions">
            ${!address.isDefault ? `
                <button class="action-btn" onclick="setDefaultAddress(${address.id})">
                    <i class="fas fa-star"></i> Set Default
                </button>
            ` : ''}
            <button class="action-btn" onclick="editAddress(${address.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="action-btn delete-btn" onclick="deleteAddressConfirm(${address.id})">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;
    
    return card;
}

// Step 25: Set default address
function setDefaultAddress(id) {
    addresses.forEach(address => address.isDefault = false);
    const address = addresses.find(a => a.id === id);
    if (address) {
        address.isDefault = true;
        renderAddresses();
        showNotification('Default address updated!');
    }
}

// Step 26: Edit address (placeholder)
function editAddress(id) {
    showNotification('Edit address feature - coming soon!');
    console.log('Edit address:', id);
}

// Step 27: Delete address confirmation
function deleteAddressConfirm(id) {
    if (addresses.length === 1) {
        showNotification('You must have at least one address');
        return;
    }
    
    if (confirm('Are you sure you want to remove this address?')) {
        addresses = addresses.filter(a => a.id !== id);
        
        // If deleted the default, make the first one default
        if (!addresses.some(a => a.isDefault)) {
            addresses[0].isDefault = true;
        }
        
        renderAddresses();
        showNotification('Address removed');
    }
}

// UTILITY FUNCTIONS

// Step 28: Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('active');
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// Step 29: Capitalize first letter
function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Step 30: Add product to cart
function addToCart(productId) {
    let cart = loadCart();
    
    // Find if product already exists in cart
    let matchingItem = cart.find(item => item.productId === productId);
    
    if (matchingItem) {
        // Increase quantity
        matchingItem.quantity += 1;
    } else {
        // Add new product to cart
        cart.push({
            productId: productId,
            quantity: 1,
            deliveryOptionsId: '1'
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart display
    updateCartDisplay();
    updateUserStats();
}

// Step 31: Handle wishlist add to cart
function setupWishlistButtons() {
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    
    // Product ID mapping for wishlist items (you can customize these)
    const wishlistProducts = [
        'e43638ce-6aa0-4b85-b27f-e1d07eb678c6', // Laptop Backpack
        '15b6fc6f-327a-4ec4-896f-486349e85a3d', // Desk Lamp
        '83d4ca15-0f35-48f9-b7f0-7b5a3b6a8c47'  // Coffee Maker
    ];
    
    wishlistButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const productId = wishlistProducts[index];
            
            // Disable button temporarily
            button.disabled = true;
            button.textContent = 'Adding...';
            
            // Add to cart
            addToCart(productId);
            
            // Show feedback
            setTimeout(() => {
                button.textContent = 'Added ✓';
                showNotification('Item added to cart!');
                
                // Reset button after 1.5 seconds
                setTimeout(() => {
                    button.textContent = 'Add to Cart';
                    button.disabled = false;
                }, 1500);
            }, 300);
        });
    });
}

// Step 32: Setup wishlist navigation
function setupWishlistNavigation() {
    // Handle "View all items" link in wishlist section
    const viewAllLinks = document.querySelectorAll('.view-all');
    viewAllLinks.forEach(link => {
        if (link.textContent.includes('items')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                goToWishlist();
            });
        }
    });
    
    // Handle wishlist nav link in header
    const navLinks = document.querySelectorAll('.user-nav a');
    navLinks.forEach(link => {
        if (link.innerHTML.includes('Wish List')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                goToWishlist();
            });
        }
    });
}

// Step 33: Setup account profile navigation
function setupAccountNavigation() {
    // Handle account nav link in header
    const navLinks = document.querySelectorAll('.user-nav a');
    navLinks.forEach(link => {
        if (link.innerHTML.includes('Account') && !link.innerHTML.includes('Orders')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                goToProfile();
            });
        }
    });
}

// Step 34: Handle quick action links
function setupQuickActions() {
    const actionLinks = document.querySelectorAll('.action-link');
    actionLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const text = link.textContent.trim();
            
            // Navigate to profile for profile-related actions
            if (text.includes('Profile') || text.includes('Password') || 
                text.includes('Privacy') || text.includes('Notification')) {
                goToProfile();
            } else {
                showNotification(`Opening ${text}...`);
            }
        });
    });
}

// Step 35: Setup cart button
function setupCartButton() {
    const cartButton = document.querySelector('.cart-btn');
    if (cartButton) {
        cartButton.addEventListener('click', (e) => {
            e.preventDefault();
            goToCart();
        });
    }
}

// Step 36: Setup orders navigation
function setupOrdersNavigation() {
    // Handle "View all orders" link
    const viewAllLinks = document.querySelectorAll('.view-all');
    viewAllLinks.forEach(link => {
        if (link.textContent.includes('orders')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                goToOrders();
            });
        }
    });
    
    // Handle clicking on order items and their buttons
    const orderItems = document.querySelectorAll('.order-item');
    orderItems.forEach(item => {
        // Make the whole order item clickable
        item.style.cursor = 'pointer';
        
        // Get the track button
        const trackBtn = item.querySelector('.track-btn');
        
        // Handle track button clicks (go to tracking page)
        if (trackBtn) {
            trackBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // Stop event from bubbling to order item
                
                // Check if it's a "Track Package" button or other button
                if (trackBtn.textContent.includes('Track')) {
                    goToTracking();
                } else {
                    // For "View Details" or "Buy Again" buttons, go to orders
                    goToOrders();
                }
            });
        }
        
        // Make the order item itself clickable (goes to orders page)
        item.addEventListener('click', (e) => {
            // Don't navigate if clicking the button (already handled above)
            if (e.target.closest('.track-btn')) {
                return;
            }
            goToOrders();
        });
    });
    
    // Handle "Orders" nav link in header
    const navLinks = document.querySelectorAll('.user-nav a');
    navLinks.forEach(link => {
        if (link.innerHTML.includes('Orders')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                goToOrders();
            });
        }
    });
}

// Step 37: Update user stats with cart info
function updateUserStats() {
    const cart = loadCart();
    const cartQuantity = calculateCartQuantity();
    
    // Update the "In transit" stat with actual cart items
    const statItems = document.querySelectorAll('.stat-item');
    if (statItems.length >= 3) {
        const cartStatDiv = statItems[2].querySelector('div');
        if (cartStatDiv) {
            cartStatDiv.textContent = `${cartQuantity} Items`;
        }
    }
}

// Step 38: Close modals when clicking outside
function setupModalClose() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// Step 39: Initialize everything when page loads
function init() {
    console.log('Account page loaded');
    
    // Update cart display
    updateCartDisplay();
    updateUserStats();
    
    // Render dynamic content
    renderPaymentMethods();
    renderAddresses();
    
    // Setup interactive elements
    setupWishlistButtons();
    setupWishlistNavigation();
    setupAccountNavigation();
    setupQuickActions();
    setupCartButton();
    setupOrdersNavigation();
    setupModalClose();
    
    // Show welcome message
    setTimeout(() => {
        showNotification('Welcome back, John!');
    }, 500);
}

// Step 40: Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Step 41: Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});