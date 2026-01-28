// ===== EXISTING TOGGLE CODE =====
// This section handles the sliding animation between Sign Up and Login forms

const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

// When clicked, it adds the class active to the container (in CSS).
registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// ===== AUTHENTICATION SYSTEM =====
// This handles login, signup, and redirects to account page

// Initialize user data from localStorage or create default
function initializeUserData() {
    if (!localStorage.getItem('users')) {
        // Create some demo users for presentation
        const demoUsers = [
            {
                id: 1,
                name: "John Doe",
                email: "john@example.com",
                password: "password123",
                phone: "+1234567890",
                joinDate: "2022-01-15",
                orders: 12,
                points: 245
            },
            {
                id: 2,
                name: "Jane Smith",
                email: "jane@example.com",
                password: "demo123",
                phone: "+0987654321",
                joinDate: "2023-03-22",
                orders: 5,
                points: 120
            }
        ];
        localStorage.setItem('users', JSON.stringify(demoUsers));
    }
    
    // Initialize current user session if not exists
    if (!sessionStorage.getItem('currentUser')) {
        sessionStorage.setItem('currentUser', JSON.stringify(null));
    }
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
function isValidPassword(password) {
    return password.length >= 6;
}

// Validate phone number
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Show error message
function showError(input, message) {
    const formGroup = input.parentElement;
    let error = formGroup.querySelector('.error-message');
    
    if (!error) {
        error = document.createElement('div');
        error.className = 'error-message';
        formGroup.appendChild(error);
    }
    
    error.textContent = message;
    input.style.borderColor = '#e74c3c';
    
    setTimeout(() => {
        error.remove();
        input.style.borderColor = '';
    }, 3000);
}

// Show success message
function showSuccess(input) {
    const formGroup = input.parentElement;
    input.style.borderColor = '#2ecc71';
    
    setTimeout(() => {
        input.style.borderColor = '';
    }, 2000);
}

// Handle user signup
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.querySelector('.sign-up input[type="text"]').value.trim();
    const email = document.querySelector('.sign-up input[type="email"]').value.trim();
    const password = document.querySelector('.sign-up input[type="password"]').value;
    const phone = document.querySelector('.sign-up input[type="tel"]').value.trim();
    
    // Validation
    if (!name) {
        showError(document.querySelector('.sign-up input[type="text"]'), 'Name is required');
        return;
    }
    
    if (!email) {
        showError(document.querySelector('.sign-up input[type="email"]'), 'Email is required');
        return;
    }
    
    if (!isValidEmail(email)) {
        showError(document.querySelector('.sign-up input[type="email"]'), 'Please enter a valid email');
        return;
    }
    
    if (!password) {
        showError(document.querySelector('.sign-up input[type="password"]'), 'Password is required');
        return;
    }
    
    if (!isValidPassword(password)) {
        showError(document.querySelector('.sign-up input[type="password"]'), 'Password must be at least 6 characters');
        return;
    }
    
    if (!phone) {
        showError(document.querySelector('.sign-up input[type="tel"]'), 'Phone number is required');
        return;
    }
    
    if (!isValidPhone(phone)) {
        showError(document.querySelector('.sign-up input[type="tel"]'), 'Please enter a valid phone number');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        showError(document.querySelector('.sign-up input[type="email"]'), 'Email already registered');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        phone: phone,
        joinDate: new Date().toISOString().split('T')[0],
        orders: 0,
        points: 50, // Bonus points for new signup
        isPrime: false,
        cart: []
    };
    
    // Add to users array
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Set as current user
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));
    
    // Show success animation
    const signupBtn = document.querySelector('.sign-up button');
    const originalText = signupBtn.textContent;
    signupBtn.textContent = 'Account Created!';
    signupBtn.style.backgroundColor = '#2ecc71';
    
    // Redirect to account page after delay
    setTimeout(() => {
        window.location.href = 'account.html';
    }, 1500);
    
    // Reset button after 3 seconds (in case redirect fails)
    setTimeout(() => {
        signupBtn.textContent = originalText;
        signupBtn.style.backgroundColor = '';
    }, 3000);
}

// Handle user login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.querySelector('.sign-in input[type="email"]').value.trim();
    const password = document.querySelector('.sign-in input[type="password"]').value;
    
    // Validation
    if (!email) {
        showError(document.querySelector('.sign-in input[type="email"]'), 'Email is required');
        return;
    }
    
    if (!password) {
        showError(document.querySelector('.sign-in input[type="password"]'), 'Password is required');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        showError(document.querySelector('.sign-in input[type="password"]'), 'Invalid email or password');
        return;
    }
    
    // Set as current user (without password for security)
    const userToStore = { ...user };
    delete userToStore.password;
    sessionStorage.setItem('currentUser', JSON.stringify(userToStore));
    
    // Show success animation
    const loginBtn = document.querySelector('.sign-in button');
    const originalText = loginBtn.textContent;
    loginBtn.textContent = 'Login Successful!';
    loginBtn.style.backgroundColor = '#2ecc71';
    
    // Redirect to account page after delay
    setTimeout(() => {
        window.location.href = 'account.html';
    }, 1500);
    
    // Reset button after 3 seconds (in case redirect fails)
    setTimeout(() => {
        loginBtn.textContent = originalText;
        loginBtn.style.backgroundColor = '';
    }, 3000);
}

// Handle social login (demo only)
function handleSocialLogin(platform) {
    // For demo purposes, create a mock user
    const mockUsers = {
        'google': {
            id: Date.now(),
            name: 'Google User',
            email: 'google.user@example.com',
            joinDate: new Date().toISOString().split('T')[0],
            orders: 8,
            points: 180,
            isPrime: true
        },
        'facebook': {
            id: Date.now() + 1,
            name: 'Facebook User',
            email: 'facebook.user@example.com',
            joinDate: new Date().toISOString().split('T')[0],
            orders: 15,
            points: 300,
            isPrime: true
        },
        'github': {
            id: Date.now() + 2,
            name: 'GitHub User',
            email: 'github.user@example.com',
            joinDate: new Date().toISOString().split('T')[0],
            orders: 3,
            points: 75,
            isPrime: false
        }
    };
    
    const user = mockUsers[platform] || mockUsers.google;
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    // Show loading state
    const socialIcon = document.querySelector(`.fa-${platform}`);
    if (socialIcon) {
        const parent = socialIcon.closest('a');
        const originalHTML = parent.innerHTML;
        parent.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        setTimeout(() => {
            parent.innerHTML = originalHTML;
            window.location.href = 'account.html';
        }, 1500);
    } else {
        setTimeout(() => {
            window.location.href = 'account.html';
        }, 1000);
    }
}

// Initialize authentication system
function initializeAuth() {
    // Check if user is already logged in
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        // Optional: Auto-redirect if already logged in
        // window.location.href = 'account.html';
    }
    
    // Initialize user data
    initializeUserData();
    
    // Add form submit handlers
    const signupForm = document.querySelector('.sign-up form');
    const loginForm = document.querySelector('.sign-in form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Add social login handlers
    document.querySelectorAll('.social-icons a').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('-').pop();
            handleSocialLogin(platform);
        });
    });
    
    // Add forgot password handler
    const forgotPasswordLink = document.querySelector('a[href="#"]');
    if (forgotPasswordLink && forgotPasswordLink.textContent.includes('Forgot')) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Password reset feature would be implemented in a full application.\n\nA reset link would be sent to your email.');
        });
    }
}

// ===== PASSWORD EMOJI FUNCTIONALITY =====
function initializePasswordEmoji() {
    console.log('Initializing password emoji feature...');
    
    function addEmojiToPasswordInput(input) {
        if (input.parentElement.classList.contains('password-input-wrapper')) {
            return;
        }
        
        const wrapper = document.createElement('div');
        wrapper.className = 'password-input-wrapper';
        
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
        
        const emoji = document.createElement('div');
        emoji.className = 'password-emoji';
        emoji.textContent = '🙈';
        emoji.setAttribute('aria-label', 'Show password');
        
        const tooltip = document.createElement('div');
        tooltip.className = 'password-emoji-tooltip';
        tooltip.textContent = 'Click to show password';
        emoji.appendChild(tooltip);
        
        wrapper.appendChild(emoji);
        
        let isPasswordVisible = false;
        
        input.addEventListener('focus', function() {
            emoji.classList.add('visible');
        });
        
        input.addEventListener('blur', function() {
            if (!isPasswordVisible) {
                emoji.classList.remove('visible');
            }
        });
        
        emoji.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            isPasswordVisible = !isPasswordVisible;
            
            if (isPasswordVisible) {
                input.type = 'text';
                emoji.textContent = '👁️';
                tooltip.textContent = 'Click to hide password';
                emoji.classList.add('blinking');
                setTimeout(() => emoji.classList.remove('blinking'), 300);
                input.focus();
            } else {
                input.type = 'password';
                emoji.textContent = '🙈';
                tooltip.textContent = 'Click to show password';
                emoji.classList.add('blinking');
                setTimeout(() => emoji.classList.remove('blinking'), 300);
                input.focus();
            }
        });
        
        input.addEventListener('click', function() {
            emoji.classList.add('visible');
        });
        
        emoji.addEventListener('mousedown', function(e) {
            e.preventDefault();
        });
        
        return wrapper;
    }
    
    function setupAllPasswordFields() {
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        console.log(`Found ${passwordInputs.length} password field(s)`);
        
        passwordInputs.forEach((input, index) => {
            addEmojiToPasswordInput(input);
        });
    }
    
    setupAllPasswordFields();
    
    registerBtn.addEventListener('click', function() {
        setTimeout(setupAllPasswordFields, 650);
    });
    
    loginBtn.addEventListener('click', function() {
        setTimeout(setupAllPasswordFields, 650);
    });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication
    initializeAuth();
    
    // Initialize password emoji
    initializePasswordEmoji();
});