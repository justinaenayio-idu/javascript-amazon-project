// Step 1: Load cart and update cart count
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

// Step 2: Calculate cart quantity
function calculateCartQuantity() {
    const cart = loadCart();
    let cartQuantity = 0;
    
    cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });
    
    return cartQuantity;
}

// Step 3: Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const quantity = calculateCartQuantity();
        cartCount.textContent = quantity;
    }
}

// PERSONAL INFORMATION EDITING

// Step 4: Toggle edit mode for personal information
function toggleEditMode(section) {
    const infoSection = document.getElementById(`${section}Info`);
    const actionsSection = document.getElementById(`${section}Actions`);
    
    // Toggle between view and edit mode
    const values = infoSection.querySelectorAll('.info-value');
    const inputs = infoSection.querySelectorAll('.info-input');
    
    values.forEach(value => {
        value.style.display = value.style.display === 'none' ? 'block' : 'none';
    });
    
    inputs.forEach(input => {
        input.style.display = input.style.display === 'none' ? 'block' : 'none';
    });
    
    // Show/hide action buttons
    if (actionsSection) {
        actionsSection.style.display = actionsSection.style.display === 'none' ? 'flex' : 'none';
    }
}

// Step 5: Save changes to personal information
function saveChanges(section) {
    const infoSection = document.getElementById(`${section}Info`);
    const inputs = infoSection.querySelectorAll('.info-input');
    const values = infoSection.querySelectorAll('.info-value');
    
    // Update values from inputs
    inputs.forEach((input, index) => {
        if (input.type === 'date') {
            // Format date nicely
            const date = new Date(input.value);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            values[index].textContent = date.toLocaleDateString('en-US', options);
        } else {
            values[index].textContent = input.value;
        }
    });
    
    // Toggle back to view mode
    toggleEditMode(section);
    
    // Show success notification
    showNotification('Personal information updated successfully!');
}

// Step 6: Cancel editing
function cancelEdit(section) {
    toggleEditMode(section);
    showNotification('Changes cancelled');
}

// PASSWORD CHANGE

// Step 7: Open change password modal
function openChangePasswordModal() {
    document.getElementById('changePasswordModal').classList.add('active');
}

// Step 8: Close change password modal
function closeChangePasswordModal() {
    document.getElementById('changePasswordModal').classList.remove('active');
    document.getElementById('changePasswordForm').reset();
}

// Step 9: Change password
function changePassword(event) {
    event.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate passwords match
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match!');
        return;
    }
    
    // Validate password length
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters long!');
        return;
    }
    
    // In a real app, you would send this to the server
    // For now, just show success message
    closeChangePasswordModal();
    showNotification('Password changed successfully!');
}

// PROFILE PICTURE

// Step 10: Open change picture modal
function openChangePictureModal() {
    document.getElementById('changePictureModal').classList.add('active');
}

// Step 11: Close change picture modal
function closeChangePictureModal() {
    document.getElementById('changePictureModal').classList.remove('active');
}

// Step 12: Handle picture upload
function handlePictureUpload(event) {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showNotification('Please upload an image file');
        return;
    }
    
    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
        showNotification('Image must be less than 2MB');
        return;
    }
    
    // Read and display the image
    const reader = new FileReader();
    reader.onload = function(e) {
        const profilePicture = document.getElementById('profilePicture');
        profilePicture.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
        closeChangePictureModal();
        showNotification('Profile picture updated!');
    };
    reader.readAsDataURL(file);
}

// TWO-FACTOR AUTHENTICATION

// Step 13: Toggle two-factor authentication
function toggleTwoFactor() {
    // In a real app, this would open a setup wizard
    showNotification('Two-factor authentication setup - coming soon!');
}

// Step 14: View login history
function viewLoginHistory() {
    showNotification('Login history feature - coming soon!');
}

// PREFERENCES

// Step 15: Toggle preference settings
function togglePreference(type) {
    const checkbox = document.getElementById(`${type}Notifications`);
    const status = checkbox.checked ? 'enabled' : 'disabled';
    showNotification(`${capitalizeFirst(type)} notifications ${status}`);
}

// PRIVACY & DATA

// Step 16: Download user data
function downloadData() {
    showNotification('Preparing your data for download...');
    
    // Simulate download delay
    setTimeout(() => {
        showNotification('Data download request submitted! You will receive an email when ready.');
    }, 2000);
}

// Step 17: Manage privacy settings
function managePrivacy() {
    showNotification('Privacy settings - coming soon!');
}

// Step 18: Open delete account modal
function openDeleteAccountModal() {
    document.getElementById('deleteAccountModal').classList.add('active');
}

// Step 19: Close delete account modal
function closeDeleteAccountModal() {
    document.getElementById('deleteAccountModal').classList.remove('active');
    document.getElementById('deleteAccountForm').reset();
}

// Step 20: Delete account
function deleteAccount(event) {
    event.preventDefault();
    
    const confirmEmail = document.getElementById('confirmEmail').value;
    const currentEmail = 'johndoe@email.com'; // In real app, get from session/storage
    
    if (confirmEmail !== currentEmail) {
        showNotification('Email does not match your account email');
        return;
    }
    
    // In a real app, this would send a delete request to the server
    if (confirm('This will permanently delete your account. Are you absolutely sure?')) {
        showNotification('Account deletion request submitted');
        closeDeleteAccountModal();
        
        // Simulate logout after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }
}

// CONNECTED ACCOUNTS

// Step 21: Connect external account
function connectAccount(provider) {
    showNotification(`Connecting ${capitalizeFirst(provider)} account...`);
    
    // Simulate connection
    setTimeout(() => {
        showNotification(`${capitalizeFirst(provider)} account connected successfully!`);
    }, 1500);
}

// Step 22: Disconnect external account
function disconnectAccount(provider) {
    if (confirm(`Are you sure you want to disconnect your ${capitalizeFirst(provider)} account?`)) {
        showNotification(`${capitalizeFirst(provider)} account disconnected`);
    }
}

// UTILITY FUNCTIONS

// Step 23: Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('active');
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// Step 24: Capitalize first letter
function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Step 25: Setup modal close on outside click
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

// Step 26: Initialize page
function init() {
    console.log('Profile page loaded');
    
    // Update cart display
    updateCartDisplay();
    
    // Setup modal interactions
    setupModalClose();
    
    // Show welcome message
    setTimeout(() => {
        showNotification('Welcome to your profile!');
    }, 500);
}

// Step 27: Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Step 28: Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});