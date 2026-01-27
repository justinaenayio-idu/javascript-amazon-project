// Account Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // ===== AUTHENTICATION CHECK =====
    // Check if user is logged in, redirect to login if not
    function checkAuthentication() {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        
        if (!currentUser) {
            // Redirect to login page
            window.location.href = 'login.html';
            return false;
        }
        
        return currentUser;
    }
    
    // Get current user
    const currentUser = checkAuthentication();
    if (!currentUser) return; // Stop execution if not authenticated
    
    console.log('User authenticated:', currentUser.name);
    console.log('Account page loaded successfully');
    
    // ===== UPDATE PAGE WITH USER DATA =====
    function updateUserData() {
        // Update welcome message
        const welcomeMessage = document.querySelector('.welcome-message h1');
        if (welcomeMessage) {
            welcomeMessage.innerHTML = `<i class="fas fa-hand-wave"></i> Welcome back, ${currentUser.name}!`;
        }
        
        // Update user stats
        const userStats = document.querySelectorAll('.stat-item div');
        if (userStats.length >= 2) {
            userStats[0].textContent = `${currentUser.orders || 0} Orders`;
            userStats[1].textContent = `${currentUser.points || 0} Points`;
        }
        
        // Update join date
        const joinDateElement = document.querySelector('.welcome-message p');
        if (joinDateElement && currentUser.joinDate) {
            const joinDate = new Date(currentUser.joinDate);
            const formattedDate = joinDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            joinDateElement.innerHTML = `Prime Member since ${formattedDate} | Last login: Today at ${new Date().toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'})}`;
        }
        
        // Update email in footer or hidden field
        const userEmailElement = document.querySelector('#user-email');
        if (userEmailElement) {
            userEmailElement.textContent = currentUser.email;
        }
    }
    
    // ===== LOGOUT FUNCTIONALITY =====
    function setupLogout() {
        const logoutBtn = document.querySelector('a[href="login.html"]');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Clear session
                sessionStorage.removeItem('currentUser');
                
                // Show logout confirmation
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check-circle"></i> Logged Out';
                this.style.backgroundColor = '#2ecc71';
                
                // Redirect after delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1000);
            });
        }
    }
    
    // ===== UPDATE CART WITH USER DATA =====
    function updateUserCart() {
        if (currentUser.cart && currentUser.cart.length > 0) {
            const cartBtn = document.querySelector('.cart-btn');
            if (cartBtn) {
                cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${currentUser.cart.length})`;
            }
        }
    }
    
    // ===== INITIALIZATION =====
    function initializePage() {
        // Add fade-in animation to all cards with delay
        const cards = document.querySelectorAll('.fade-in');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
        
        // Update page with user data
        updateUserData();
        
        // Update cart
        updateUserCart();
        
        // Setup logout
        setupLogout();
        
        // Update last login time
        updateLastLogin();
        
        // Update cart count randomly (for demo)
        updateCartCount();
        
        // Update Prime renewal countdown
        updatePrimeRenewal();
        
        // Add event listeners
        addEventListeners();
        
        // Initialize demo features
        initializeDemoFeatures();
    }
    
    // Rest of your existing account.js functions...
    // [Keep all your existing functions from account.js here]
    
    // Initialize the page
    initializePage();
});


// Account Page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Account page loaded successfully');
    
    // ===== INITIALIZATION =====
    initializePage();
    
    // ===== FUNCTION DEFINITIONS =====
    
    function initializePage() {
        // Add fade-in animation to all cards with delay
        const cards = document.querySelectorAll('.fade-in');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
        
        // Update last login time
        updateLastLogin();
        
        // Update cart count randomly (for demo)
        updateCartCount();
        
        // Update Prime renewal countdown
        updatePrimeRenewal();
        
        // Add event listeners
        addEventListeners();
        
        // Initialize demo features
        initializeDemoFeatures();
    }
    
    function updateLastLogin() {
        const now = new Date();
        const options = { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        };
        const timeString = now.toLocaleTimeString('en-US', options);
        const loginElement = document.querySelector('.welcome-message p');
        if (loginElement) {
            loginElement.innerHTML = 
                `Prime Member since 2022 | Last login: Today at ${timeString}`;
        }
    }
    
    function updateCartCount() {
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            const cartCount = Math.floor(Math.random() * 5) + 1;
            cartBtn.innerHTML = 
                `<i class="fas fa-shopping-cart"></i> Cart (${cartCount})`;
        }
    }
    
    function updatePrimeRenewal() {
        const renewalDate = new Date();
        renewalDate.setFullYear(2024, 11, 15); // Dec 15, 2024
        const today = new Date();
        const diffTime = renewalDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const statItem = document.querySelector('.user-stats .stat-item:nth-child(4) small');
        if (statItem) {
            if (diffDays > 0) {
                statItem.textContent = `Renews in ${diffDays} days`;
            } else {
                statItem.textContent = 'Renews today';
            }
        }
    }
    
    function addEventListeners() {
        // Order track buttons
        document.querySelectorAll('.track-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const orderText = this.parentElement.querySelector('h4').textContent;
                alert(`Tracking order for: ${orderText}\n\nThis feature would show real-time tracking in a full application.`);
            });
        });
        
        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(button => {
            button.addEventListener('click', function() {
                const itemName = this.parentElement.querySelector('h4').textContent;
                const itemPrice = this.parentElement.querySelector('p').textContent;
                
                // Visual feedback
                const originalText = this.textContent;
                this.textContent = 'Added to Cart!';
                this.style.backgroundColor = '#28a745';
                
                // Update cart count
                updateCartCount();
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                    alert(`Added "${itemName}" (${itemPrice}) to your cart!`);
                }, 1500);
            });
        });
        
        // Add payment method button
        const addPaymentBtn = document.querySelector('.add-payment-btn');
        if (addPaymentBtn) {
            addPaymentBtn.addEventListener('click', function() {
                alert('Payment method form would open here in a full application.\n\nUsers could add credit cards, debit cards, or digital wallets.');
            });
        }
        
        // View recommendations button
        const viewRecommendationsBtn = document.querySelector('.view-recommendations-btn');
        if (viewRecommendationsBtn) {
            viewRecommendationsBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Loading personalized recommendations based on your browsing and purchase history...');
            });
        }
        
        // Prime manage button
        const primeManageBtn = document.querySelector('.prime-manage-btn');
        if (primeManageBtn) {
            primeManageBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Prime membership management portal would open here.\n\nFeatures: Renewal settings, payment method, member benefits.');
            });
        }
        
        // Action links
        document.querySelectorAll('.action-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const actionName = this.textContent.trim();
                alert(`Opening ${actionName} settings...\n\nThis would navigate to the appropriate settings page.`);
            });
        });
        
        // View all links
        document.querySelectorAll('.view-all').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const sectionName = this.parentElement.querySelector('h2').textContent;
                alert(`Loading all ${sectionName}...\n\nThis would show a comprehensive list with search and filter options.`);
            });
        });
        
        // Navigation links
        const navLinks = document.querySelectorAll('.user-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#' || this.classList.contains('cart-btn')) {
                    e.preventDefault();
                    
                    // Remove active state from all nav links
                    navLinks.forEach(l => l.style.backgroundColor = '');
                    
                    // Add active state to clicked link
                    this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                    
                    // Special handling for cart button
                    if (this.classList.contains('cart-btn')) {
                        alert('Your cart would open here with all selected items.');
                    }
                }
            });
        });
        
        // Footer links
        document.querySelectorAll('.footer-links a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const linkText = this.textContent;
                console.log(`Footer link clicked: ${linkText}`);
                // In a real application, this would navigate to the appropriate page
            });
        });
    }
    
    function initializeDemoFeatures() {
        // Simulate order status updates
        simulateOrderUpdates();
        
        // Add placeholder image loading simulation
        simulateImageLoading();
        
        // Add live user stats updates
        updateUserStats();
    }
    
    function simulateOrderUpdates() {
        // Randomly update order statuses (for demo purposes)
        setInterval(() => {
            const processingOrders = document.querySelectorAll('.status-processing');
            if (processingOrders.length > 0) {
                processingOrders.forEach(order => {
                    if (Math.random() > 0.7) {
                        order.textContent = 'Shipped';
                        order.className = 'order-status status-delivered';
                        order.parentElement.querySelector('.track-btn').textContent = 'Track Package';
                    }
                });
            }
        }, 10000); // Check every 10 seconds
    }
    
    function simulateImageLoading() {
        // In a real application, this would load actual product images
        // For now, we'll just add a loading simulation
        setTimeout(() => {
            const placeholders = document.querySelectorAll('.placeholder-img');
            placeholders.forEach(placeholder => {
                placeholder.style.animation = 'none';
                placeholder.style.background = '#f0f0f0';
                placeholder.innerHTML = '<i class="fas fa-image" style="font-size: 24px; color: #ccc; line-height: 120px;"></i>';
            });
        }, 2000);
    }
    
    function updateUserStats() {
        // Simulate live updates to user stats
        setInterval(() => {
            const pointsElement = document.querySelector('.stat-item:nth-child(2) div');
            if (pointsElement) {
                const currentPoints = parseInt(pointsElement.textContent);
                const newPoints = currentPoints + Math.floor(Math.random() * 3);
                pointsElement.textContent = `${newPoints} Points`;
            }
            
            const transitElement = document.querySelector('.stat-item:nth-child(3) div');
            if (transitElement) {
                const currentItems = parseInt(transitElement.textContent);
                // Randomly update items in transit
                if (Math.random() > 0.8) {
                    const newItems = Math.max(0, currentItems - 1);
                    transitElement.textContent = `${newItems} Items`;
                }
            }
        }, 15000); // Update every 15 seconds
    }
    
    // ===== UTILITY FUNCTIONS =====
    
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            z-index: 10000;
            display: flex;
            justify-content: space-between;
            align-items: center;
            min-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        
        // Add close button functionality
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Add to document
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
        
        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // ===== DEMO MODE CONTROLS =====
    
    // Add demo mode controls (for presentation purposes)
    function addDemoControls() {
        const demoControls = document.createElement('div');
        demoControls.id = 'demo-controls';
        demoControls.innerHTML = `
            <div style="position: fixed; bottom: 20px; right: 20px; background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); z-index: 1000;">
                <h4 style="margin-bottom: 10px; color: #333;">Demo Controls</h4>
                <button id="simulate-order" style="background: #ff9900; color: white; border: none; padding: 8px 12px; border-radius: 4px; margin: 5px; cursor: pointer;">Simulate New Order</button>
                <button id="add-wishlist" style="background: #28a745; color: white; border: none; padding: 8px 12px; border-radius: 4px; margin: 5px; cursor: pointer;">Add Wishlist Item</button>
                <button id="update-points" style="background: #17a2b8; color: white; border: none; padding: 8px 12px; border-radius: 4px; margin: 5px; cursor: pointer;">Update Points</button>
            </div>
        `;
        
        document.body.appendChild(demoControls);
        
        // Add demo control event listeners
        document.getElementById('simulate-order').addEventListener('click', simulateNewOrder);
        document.getElementById('add-wishlist').addEventListener('click', simulateNewWishlistItem);
        document.getElementById('update-points').addEventListener('click', updatePointsManually);
    }
    
    function simulateNewOrder() {
        const orderGrid = document.querySelector('.order-grid');
        if (orderGrid) {
            const newOrder = document.createElement('div');
            newOrder.className = 'order-item';
            newOrder.innerHTML = `
                <div class="order-date">Order #112-456789-${Math.floor(Math.random() * 900000) + 100000} | Just now</div>
                <h4>Demo Product</h4>
                <div class="order-total">$${(Math.random() * 100 + 10).toFixed(2)}</div>
                <span class="order-status status-processing">Processing</span>
                <a href="#" class="btn track-btn">View Details</a>
            `;
            orderGrid.prepend(newOrder);
            
            // Update order count
            const orderStat = document.querySelector('.stat-item:nth-child(1) div');
            if (orderStat) {
                const currentOrders = parseInt(orderStat.textContent);
                orderStat.textContent = `${currentOrders + 1} Orders`;
            }
            
            showNotification('New order received!', 'success');
        }
    }
    
    function simulateNewWishlistItem() {
        const wishlistGrid = document.querySelector('.wishlist-grid');
        if (wishlistGrid) {
            const newItem = document.createElement('div');
            newItem.className = 'wishlist-item';
            newItem.innerHTML = `
                <div class="placeholder-img" style="height: 150px;"></div>
                <h4>New Demo Item</h4>
                <p>$${(Math.random() * 100 + 10).toFixed(2)}</p>
                <button class="btn wishlist-btn">Add to Cart</button>
            `;
            wishlistGrid.appendChild(newItem);
            showNotification('New item added to wishlist!', 'success');
        }
    }
    
    function updatePointsManually() {
        const pointsElement = document.querySelector('.stat-item:nth-child(2) div');
        if (pointsElement) {
            const currentPoints = parseInt(pointsElement.textContent);
            const newPoints = currentPoints + 50;
            pointsElement.textContent = `${newPoints} Points`;
            showNotification('+50 Reward Points added!', 'success');
        }
    }
    
    // Uncomment the line below to enable demo controls during presentation
    // addDemoControls();
});