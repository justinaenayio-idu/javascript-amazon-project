// Step 1: Initialize payment methods data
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

let selectedPaymentId = 1; // Default selected payment

// Step 2: Render all payment methods
function renderPaymentMethods() {
    const container = document.getElementById('paymentMethodsContainer');
    container.innerHTML = '';

    paymentMethods.forEach(method => {
        const card = createPaymentCard(method);
        container.appendChild(card);
    });
}

// Step 3: Create a single payment card element
function createPaymentCard(method) {
    const card = document.createElement('div');
    card.className = `payment-card ${method.id === selectedPaymentId ? 'selected' : ''}`;
    card.onclick = () => selectPayment(method.id);

    // Get the appropriate icon and name
    const iconInfo = getPaymentIcon(method.type);

    card.innerHTML = `
        <i class="${iconInfo.icon} payment-icon"></i>
        <div class="payment-info">
            <h4>${iconInfo.name} ending in ${method.lastFour}</h4>
            <p>${method.expiry ? 'Expires ' + method.expiry : method.holderName}</p>
        </div>
        ${method.isDefault ? '<span class="payment-badge badge-default">Default</span>' : ''}
        ${method.id === selectedPaymentId ? '<span class="payment-badge badge-selected">Selected</span>' : ''}
        <div class="payment-actions" onclick="event.stopPropagation()">
            ${!method.isDefault ? `<button class="action-btn" onclick="setAsDefault(${method.id})">
                <i class="fas fa-star"></i> Set Default
            </button>` : ''}
            <button class="action-btn delete-btn" onclick="deletePayment(${method.id})">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;

    return card;
}

// Step 4: Get icon and name based on payment type
function getPaymentIcon(type) {
    const icons = {
        'visa': { icon: 'fab fa-cc-visa', name: 'Visa' },
        'mastercard': { icon: 'fab fa-cc-mastercard', name: 'Mastercard' },
        'amex': { icon: 'fab fa-cc-amex', name: 'American Express' },
        'paypal': { icon: 'fab fa-paypal', name: 'PayPal' },
        'bank': { icon: 'fas fa-university', name: 'Bank Account' }
    };
    return icons[type] || { icon: 'fas fa-credit-card', name: 'Card' };
}

// Step 5: Select a payment method
function selectPayment(id) {
    selectedPaymentId = id;
    renderPaymentMethods();
    showNotification('Payment method selected');
}

// Step 6: Set payment as default
function setAsDefault(id) {
    // Remove default from all methods
    paymentMethods.forEach(method => method.isDefault = false);
    
    // Set new default
    const method = paymentMethods.find(m => m.id === id);
    if (method) {
        method.isDefault = true;
        renderPaymentMethods();
        showNotification('Default payment method updated');
    }
}

// Step 7: Delete a payment method
function deletePayment(id) {
    if (paymentMethods.length === 1) {
        showNotification('You must have at least one payment method');
        return;
    }

    if (confirm('Are you sure you want to remove this payment method?')) {
        paymentMethods = paymentMethods.filter(m => m.id !== id);
        
        // If deleted the selected payment, select the first one
        if (selectedPaymentId === id) {
            selectedPaymentId = paymentMethods[0].id;
        }
        
        // If deleted the default, make the first one default
        if (!paymentMethods.some(m => m.isDefault)) {
            paymentMethods[0].isDefault = true;
        }
        
        renderPaymentMethods();
        showNotification('Payment method removed');
    }
}

// Step 8: Open add payment modal
function openAddPaymentModal() {
    document.getElementById('addPaymentModal').classList.add('active');
}

// Step 9: Close add payment modal
function closeAddPaymentModal() {
    document.getElementById('addPaymentModal').classList.remove('active');
    document.getElementById('addPaymentForm').reset();
    hideAllFormFields();
}

// Step 10: Update form fields based on payment type
function updateFormFields() {
    const paymentType = document.getElementById('paymentType').value;
    hideAllFormFields();

    if (paymentType === 'visa' || paymentType === 'mastercard' || paymentType === 'amex') {
        document.getElementById('cardFields').style.display = 'block';
    } else if (paymentType === 'paypal') {
        document.getElementById('paypalFields').style.display = 'block';
    } else if (paymentType === 'bank') {
        document.getElementById('bankFields').style.display = 'block';
    }
}

// Step 11: Hide all form field sections
function hideAllFormFields() {
    document.getElementById('cardFields').style.display = 'none';
    document.getElementById('paypalFields').style.display = 'none';
    document.getElementById('bankFields').style.display = 'none';
}

// Step 12: Add new payment method
function addPaymentMethod(event) {
    event.preventDefault();
    
    const paymentType = document.getElementById('paymentType').value;
    let newPayment = {
        id: Date.now(), // Simple unique ID
        type: paymentType,
        isDefault: false
    };

    if (paymentType === 'visa' || paymentType === 'mastercard' || paymentType === 'amex') {
        const cardNumber = document.getElementById('cardNumber').value;
        newPayment.lastFour = cardNumber.slice(-4);
        newPayment.expiry = document.getElementById('expiryDate').value;
        newPayment.holderName = document.getElementById('cardName').value;
    } else if (paymentType === 'paypal') {
        const email = document.getElementById('paypalEmail').value;
        newPayment.lastFour = email.split('@')[0].slice(-4);
        newPayment.holderName = email;
        newPayment.expiry = null;
    } else if (paymentType === 'bank') {
        const accountNumber = document.getElementById('accountNumber').value;
        newPayment.lastFour = accountNumber.slice(-4);
        newPayment.holderName = document.getElementById('accountName').value;
        newPayment.expiry = null;
    }

    paymentMethods.push(newPayment);
    renderPaymentMethods();
    closeAddPaymentModal();
    showNotification('Payment method added successfully');
}

// Step 13: Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('active');
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// Step 14: Initialize on page load
renderPaymentMethods();