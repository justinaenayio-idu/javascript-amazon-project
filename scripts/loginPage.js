const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

//When clicked, it adds the class active to the container (in CSS).
registerBtn.addEventListener('click', () => {
  container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
  container.classList.add("active");
});

// ===== PASSWORD EMOJI FUNCTIONALITY =====
// Replace the existing initializePasswordEmoji function with this:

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
        
        // Create the 🙈 emoji
        const emoji = document.createElement('div');
        emoji.className = 'password-emoji';
        emoji.textContent = '🙈'; // This is the closed eyes emoji
        emoji.setAttribute('aria-label', 'Show password');
        
        // Add tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'password-emoji-tooltip';
        tooltip.textContent = 'Click to show password';
        emoji.appendChild(tooltip);
        
        wrapper.appendChild(emoji);
        
        let isPasswordVisible = false;
        
        // Show emoji when input is focused
        input.addEventListener('focus', function() {
            emoji.classList.add('visible');
        });
        
        // Hide emoji when input loses focus
        input.addEventListener('blur', function() {
            // Only hide if password is not visible
            if (!isPasswordVisible) {
                emoji.classList.remove('visible');
            }
        });
        
        // Click emoji to toggle password visibility
        emoji.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            isPasswordVisible = !isPasswordVisible;
            
            if (isPasswordVisible) {
                // Show password and change emoji to open eye
                input.type = 'text';
                emoji.textContent = '👁️';
                tooltip.textContent = 'Click to hide password';
                emoji.classList.add('blinking');
                setTimeout(() => emoji.classList.remove('blinking'), 300);
                
                // Keep focus on input
                input.focus();
            } else {
                // Hide password and change emoji back to closed eyes
                input.type = 'password';
                emoji.textContent = '🙈';
                tooltip.textContent = 'Click to show password';
                emoji.classList.add('blinking');
                setTimeout(() => emoji.classList.remove('blinking'), 300);
                
                // Keep focus on input
                input.focus();
            }
        });
        
        // Also allow clicking on the input to show/hide emoji
        input.addEventListener('click', function() {
            emoji.classList.add('visible');
        });
        
        // Prevent form submission on emoji click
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
    
    // Initial setup
    setupAllPasswordFields();
    
    // Re-initialize when forms toggle
    registerBtn.addEventListener('click', function() {
        setTimeout(setupAllPasswordFields, 650);
    });
    
    loginBtn.addEventListener('click', function() {
        setTimeout(setupAllPasswordFields, 650);
    });
}

// Initialize when page loads
initializePasswordEmoji();