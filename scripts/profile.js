// ==========================================
// STEP 1: LOAD CART AND UPDATE CART COUNT
// ==========================================

/*
  LOAD CART FUNCTION:
  Retrieves cart data from browser's localStorage
  
  RETURNS:
  Array of cart items
  
  Like retrieving stored sample data from freezer
*/
function loadCart() {
    /*
      LOAD FROM LOCALSTORAGE:
      localStorage.getItem('cart') → returns JSON string or null
      JSON.parse() → converts JSON string to JavaScript array/object
      
      EXAMPLE:
      localStorage: '{"productId":"abc","quantity":2}'
      After parse: {productId:"abc",quantity:2}
    */
    let cart = JSON.parse(localStorage.getItem('cart'));
    
    /*
      IF CART DOESN'T EXIST:
      Create default cart with sample items
      
      !cart = "cart is null or undefined"
    */
    if (!cart) {
        /*
          DEFAULT CART STRUCTURE:
          Array of objects, each representing one item in cart
          
          OBJECT PROPERTIES:
          - productId: unique product identifier (string)
          - quantity: how many of this product (number)
          - deliveryOptionsId: which delivery speed selected (string)
        */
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
    
    /*
      RETURN STATEMENT:
      Sends cart array back to whoever called this function
    */
    return cart;
}

// ==========================================
// STEP 2: CALCULATE CART QUANTITY
// ==========================================

/*
  CALCULATE TOTAL ITEMS FUNCTION:
  Counts total number of items in cart (not unique products)
  
  EXAMPLE:
  Cart has:
  - 2 socks
  - 3 basketballs
  Total quantity = 5 items
  
  RETURNS:
  Number (total items)
*/
function calculateCartQuantity() {
    
    // Get cart data
    const cart = loadCart();
    
    /*
      ACCUMULATOR PATTERN:
      Start with 0, add each item's quantity
      
      Like counting total specimens across multiple containers
    */
    let cartQuantity = 0;
    
    /*
      LOOP THROUGH CART:
      For each item, add its quantity to total
    */
    cart.forEach((cartItem) => {
        /*
          += OPERATOR:
          Add to existing value
          
          cartQuantity = cartQuantity + cartItem.quantity
          
          If cartQuantity = 2 and cartItem.quantity = 3:
          cartQuantity = 2 + 3 = 5
        */
        cartQuantity += cartItem.quantity;
    });
    
    return cartQuantity;
}

// ==========================================
// STEP 3: UPDATE CART DISPLAY
// ==========================================

/*
  UPDATE CART DISPLAY FUNCTION:
  Updates the cart icon badge showing number of items
  
  Like updating a counter on lab equipment
*/
function updateCartDisplay() {
    
    /*
      GET CART COUNT ELEMENT:
      The badge/number showing on cart icon in header
    */
    const cartCount = document.getElementById('cartCount');
    
    /*
      CHECK IF ELEMENT EXISTS:
      Prevents errors if element not on this page
      
      Some pages might not have cart icon
      Guard clause prevents trying to update non-existent element
    */
    if (cartCount) {
        // Calculate total items
        const quantity = calculateCartQuantity();
        
        /*
          UPDATE TEXT:
          .textContent = sets the text inside element
          
          If quantity = 5, cart badge shows "5"
        */
        cartCount.textContent = quantity;
    }
}

// ==========================================
// PERSONAL INFORMATION EDITING
// ==========================================

// ==========================================
// STEP 4: TOGGLE EDIT MODE FOR PERSONAL INFORMATION
// ==========================================

/*
  TOGGLE EDIT MODE FUNCTION:
  Switches between viewing and editing personal info
  
  PARAMETER:
  section = which section to toggle (string like 'personal')
  
  VIEW MODE: Shows values as text
  EDIT MODE: Shows input fields for editing
  
  Like switching microscope between observation and adjustment mode
*/
function toggleEditMode(section) {
    
    /*
      TEMPLATE LITERAL IN SELECTOR:
      `${section}Info`
      
      If section = 'personal':
      Result: 'personalInfo'
      
      Gets the info display section
    */
    const infoSection = document.getElementById(`${section}Info`);
    const actionsSection = document.getElementById(`${section}Actions`);
    
    /*
      QUERYSELECTORALL:
      Finds ALL elements matching selector
      Returns NodeList (array-like)
      
      .info-value = display text (view mode)
      .info-input = input fields (edit mode)
    */
    const values = infoSection.querySelectorAll('.info-value');
    const inputs = infoSection.querySelectorAll('.info-input');
    
    /*
      TOGGLE VALUE VISIBILITY:
      Show if hidden, hide if shown
    */
    values.forEach(value => {
        /*
          TERNARY OPERATOR:
          condition ? valueIfTrue : valueIfFalse
          
          value.style.display === 'none' ? 'block' : 'none'
          
          If currently hidden ('none'):
            → Show it ('block')
          If currently shown:
            → Hide it ('none')
            
          TOGGLE PATTERN: Flips between two states
          
          Like switching a light on/off
        */
        value.style.display = value.style.display === 'none' ? 'block' : 'none';
    });
    
    /*
      TOGGLE INPUT VISIBILITY:
      Same pattern - show if hidden, hide if shown
    */
    inputs.forEach(input => {
        input.style.display = input.style.display === 'none' ? 'block' : 'none';
    });
    
    /*
      TOGGLE ACTION BUTTONS:
      Show/hide Save and Cancel buttons
      
      'flex' instead of 'block' for flexbox layout
    */
    if (actionsSection) {
        actionsSection.style.display = actionsSection.style.display === 'none' ? 'flex' : 'none';
    }
}

// ==========================================
// STEP 5: SAVE CHANGES TO PERSONAL INFORMATION
// ==========================================

/*
  SAVE CHANGES FUNCTION:
  Copies values from input fields to display text
  Then switches back to view mode
  
  PARAMETER:
  section = which section to save
*/
function saveChanges(section) {
    
    // Get the section and its inputs/values
    const infoSection = document.getElementById(`${section}Info`);
    const inputs = infoSection.querySelectorAll('.info-input');
    const values = infoSection.querySelectorAll('.info-value');
    
    /*
      UPDATE VALUES FROM INPUTS:
      
      FOREACH WITH INDEX:
      .forEach((item, index) => { ... })
      
      item = current element
      index = position in array (0, 1, 2, ...)
      
      We need index to match inputs with values
      Input 0 → Value 0
      Input 1 → Value 1
      etc.
    */
    inputs.forEach((input, index) => {
        
        /*
          CHECK INPUT TYPE:
          Date inputs need special formatting
          
          input.type = returns input type ('text', 'email', 'date', etc.)
        */
        if (input.type === 'date') {
            
            /*
              FORMAT DATE:
              
              1. new Date(input.value)
                 Creates Date object from input value
                 input.value = "2024-01-28"
                 
              2. const options = { ... }
                 Formatting options for date display
                 
              3. date.toLocaleDateString('en-US', options)
                 Converts date to formatted string
                 
              RESULT:
              "2024-01-28" → "January 28, 2024"
              
              Like converting raw measurement to standard notation
            */
            const date = new Date(input.value);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            values[index].textContent = date.toLocaleDateString('en-US', options);
            
        } else {
            /*
              REGULAR INPUT:
              Just copy value directly
              
              ARRAY INDEX:
              values[index] = accesses array element at position 'index'
              
              index = 0 → first element
              index = 1 → second element
              etc.
            */
            values[index].textContent = input.value;
        }
    });
    
    /*
      SWITCH BACK TO VIEW MODE:
      Hide inputs, show values
    */
    toggleEditMode(section);
    
    /*
      USER FEEDBACK:
      Show success notification
    */
    showNotification('Personal information updated successfully!');
}

// ==========================================
// STEP 6: CANCEL EDITING
// ==========================================

/*
  CANCEL EDIT FUNCTION:
  Discards changes and returns to view mode
  
  Input values remain unchanged (not saved)
  Just toggles display back
*/
function cancelEdit(section) {
    toggleEditMode(section);
    showNotification('Changes cancelled');
}

// ==========================================
// PASSWORD CHANGE
// ==========================================

// ==========================================
// STEP 7: OPEN CHANGE PASSWORD MODAL
// ==========================================

/*
  OPEN MODAL FUNCTION:
  Shows the password change popup
*/
function openChangePasswordModal() {
    /*
      ADD 'ACTIVE' CLASS:
      CSS: .modal { display: none; }
      CSS: .modal.active { display: flex; }
      
      Adding class makes modal visible
    */
    document.getElementById('changePasswordModal').classList.add('active');
}

// ==========================================
// STEP 8: CLOSE CHANGE PASSWORD MODAL
// ==========================================

/*
  CLOSE MODAL FUNCTION:
  Hides modal and clears form
*/
function closeChangePasswordModal() {
    // Remove active class (hides modal)
    document.getElementById('changePasswordModal').classList.remove('active');
    
    /*
      RESET FORM:
      .reset() = built-in form method
      Clears all input fields back to defaults
      
      Like cleaning equipment after use
    */
    document.getElementById('changePasswordForm').reset();
}

// ==========================================
// STEP 9: CHANGE PASSWORD
// ==========================================

/*
  CHANGE PASSWORD FUNCTION:
  Validates and processes password change
  
  PARAMETER:
  event = form submit event
*/
function changePassword(event) {
    
    /*
      PREVENT DEFAULT:
      Stops form from submitting normally (which would refresh page)
    */
    event.preventDefault();
    
    /*
      GET INPUT VALUES:
      .value = gets what user typed in input field
    */
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    /*
      ==========================================
      VALIDATION CHECKS
      ==========================================
    */
    
    /*
      CHECK 1: PASSWORDS MATCH
      !== = not equal to
      
      If passwords don't match, show error and exit
    */
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match!');
        return; // Stop here (don't save)
    }
    
    /*
      CHECK 2: PASSWORD LENGTH
      .length = number of characters in string
      
      Require at least 8 characters for security
    */
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters long!');
        return;
    }
    
    /*
      IN REAL APP:
      Would send to server to verify current password
      and save new password
      
      SECURITY NOTE:
      - Never store plain text passwords
      - Always hash passwords on server
      - Use HTTPS for transmission
      
      For demo, just show success
    */
    closeChangePasswordModal();
    showNotification('Password changed successfully!');
}

// ==========================================
// PROFILE PICTURE
// ==========================================

// ==========================================
// STEP 10: OPEN CHANGE PICTURE MODAL
// ==========================================

function openChangePictureModal() {
    document.getElementById('changePictureModal').classList.add('active');
}

// ==========================================
// STEP 11: CLOSE CHANGE PICTURE MODAL
// ==========================================

function closeChangePictureModal() {
    document.getElementById('changePictureModal').classList.remove('active');
}

// ==========================================
// STEP 12: HANDLE PICTURE UPLOAD
// ==========================================

/*
  PICTURE UPLOAD FUNCTION:
  Processes uploaded image file
  
  PARAMETER:
  event = file input change event
*/
function handlePictureUpload(event) {
    
    /*
      GET SELECTED FILE:
      event.target = the file input element
      .files = array of selected files
      [0] = first file (only allowing one)
      
      <input type="file"> allows file selection
      User selects file → this function runs
    */
    const file = event.target.files[0];
    
    /*
      GUARD CLAUSE:
      If no file selected, exit early
    */
    if (!file) return;
    
    /*
      ==========================================
      VALIDATION
      ==========================================
    */
    
    /*
      CHECK 1: FILE TYPE
      
      file.type = MIME type string
      Examples: 'image/jpeg', 'image/png', 'application/pdf'
      
      .startsWith('image/')
      Checks if string begins with 'image/'
      
      Accepts: image/jpeg, image/png, image/gif, etc.
      Rejects: application/pdf, text/plain, etc.
      
      Like verifying sample type before testing
    */
    if (!file.type.startsWith('image/')) {
        showNotification('Please upload an image file');
        return;
    }
    
    /*
      CHECK 2: FILE SIZE
      
      file.size = size in bytes
      
      SIZE CALCULATION:
      2 * 1024 * 1024
      = 2 * 1024 KB
      = 2 MB
      
      1024 bytes = 1 kilobyte (KB)
      1024 KB = 1 megabyte (MB)
      
      Prevents uploading huge files
    */
    if (file.size > 2 * 1024 * 1024) {
        showNotification('Image must be less than 2MB');
        return;
    }
    
    /*
      ==========================================
      READ AND DISPLAY IMAGE
      ==========================================
      
      FILEREADER API:
      Browser API for reading file contents
      
      Process:
      1. Create FileReader
      2. Set onload callback (what to do when file loads)
      3. Start reading file
      4. When done, onload runs with file data
      
      Like loading sample into instrument and waiting for results
    */
    
    /*
      CREATE FILE READER:
    */
    const reader = new FileReader();
    
    /*
      SET CALLBACK:
      reader.onload = function(e) { ... }
      
      This function runs AFTER file is read
      Asynchronous - doesn't block other code
      
      PARAMETER:
      e = event object with file data
    */
    reader.onload = function(e) {
        
        /*
          GET PROFILE PICTURE ELEMENT:
          The circular profile picture div
        */
        const profilePicture = document.getElementById('profilePicture');
        
        /*
          CREATE IMAGE HTML:
          
          e.target.result = base64 data URL of image
          Looks like: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
          
          TEMPLATE LITERAL:
          Creates <img> tag with:
          - src set to image data
          - width/height 100% (fill container)
          - border-radius 50% (circular)
          - object-fit cover (crop to fit)
        */
        profilePicture.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
        
        // Close modal and show success
        closeChangePictureModal();
        showNotification('Profile picture updated!');
    };
    
    /*
      START READING FILE:
      .readAsDataURL(file)
      
      Reads file and converts to data URL
      When done, calls onload function above
      
      DATA URL:
      base64-encoded image data that can be used in src attribute
      
      Like processing sample and getting digital readout
    */
    reader.readAsDataURL(file);
}

// ==========================================
// TWO-FACTOR AUTHENTICATION
// ==========================================

// ==========================================
// STEP 13: TOGGLE TWO-FACTOR AUTHENTICATION
// ==========================================

/*
  TWO-FACTOR AUTH FUNCTION:
  Placeholder for 2FA setup
  
  In real app, would:
  1. Generate QR code
  2. User scans with authenticator app
  3. User enters verification code
  4. Enable 2FA on account
*/
function toggleTwoFactor() {
    // Placeholder notification
    showNotification('Two-factor authentication setup - coming soon!');
}

// ==========================================
// STEP 14: VIEW LOGIN HISTORY
// ==========================================

/*
  LOGIN HISTORY FUNCTION:
  Would show list of recent logins with:
  - Date/time
  - Location
  - Device
  - IP address
*/
function viewLoginHistory() {
    showNotification('Login history feature - coming soon!');
}

// ==========================================
// PREFERENCES
// ==========================================

// ==========================================
// STEP 15: TOGGLE PREFERENCE SETTINGS
// ==========================================

/*
  TOGGLE PREFERENCE FUNCTION:
  Handles checkbox changes for notification preferences
  
  PARAMETER:
  type = preference type ('email', 'push', 'sms', 'marketing')
*/
function togglePreference(type) {
    
    /*
      GET CHECKBOX ELEMENT:
      Template literal creates ID like 'emailNotifications'
    */
    const checkbox = document.getElementById(`${type}Notifications`);
    
    /*
      CHECK CHECKBOX STATE:
      checkbox.checked = boolean (true/false)
      
      TERNARY OPERATOR:
      checked ? 'enabled' : 'disabled'
      
      If checked (true): status = 'enabled'
      If not checked (false): status = 'disabled'
    */
    const status = checkbox.checked ? 'enabled' : 'disabled';
    
    /*
      SHOW NOTIFICATION:
      capitalizeFirst() = utility function
      Makes first letter uppercase
      
      'email' → 'Email'
      
      Result: "Email notifications enabled"
    */
    showNotification(`${capitalizeFirst(type)} notifications ${status}`);
}

// ==========================================
// PRIVACY & DATA
// ==========================================

// ==========================================
// STEP 16: DOWNLOAD USER DATA
// ==========================================

/*
  DOWNLOAD DATA FUNCTION:
  Requests export of all user data
  
  GDPR/CCPA requirement:
  Users have right to download their data
*/
function downloadData() {
    
    // Show initial message
    showNotification('Preparing your data for download...');
    
    /*
      SIMULATE PROCESSING DELAY:
      In real app, server would:
      1. Collect all user data
      2. Package as JSON/CSV/ZIP
      3. Email download link
      
      setTimeout simulates this delay
    */
    setTimeout(() => {
        showNotification('Data download request submitted! You will receive an email when ready.');
    }, 2000);
}

// ==========================================
// STEP 17: MANAGE PRIVACY SETTINGS
// ==========================================

/*
  PRIVACY SETTINGS FUNCTION:
  Would open page/modal with:
  - Data sharing preferences
  - Cookie settings
  - Third-party access
  - Data retention settings
*/
function managePrivacy() {
    showNotification('Privacy settings - coming soon!');
}

// ==========================================
// STEP 18: OPEN DELETE ACCOUNT MODAL
// ==========================================

function openDeleteAccountModal() {
    document.getElementById('deleteAccountModal').classList.add('active');
}

// ==========================================
// STEP 19: CLOSE DELETE ACCOUNT MODAL
// ==========================================

function closeDeleteAccountModal() {
    document.getElementById('deleteAccountModal').classList.remove('active');
    document.getElementById('deleteAccountForm').reset();
}

// ==========================================
// STEP 20: DELETE ACCOUNT
// ==========================================

/*
  DELETE ACCOUNT FUNCTION:
  Permanently deletes user account
  
  IMPORTANT: This is irreversible!
  
  PARAMETER:
  event = form submit event
*/
function deleteAccount(event) {
    event.preventDefault();
    
    /*
      GET CONFIRMATION EMAIL:
      User must type their email to confirm deletion
      Extra safety measure
    */
    const confirmEmail = document.getElementById('confirmEmail').value;
    
    /*
      GET CURRENT EMAIL:
      In real app, would get from:
      - sessionStorage
      - Server session
      - JWT token
      
      Hard-coded here for demo
    */
    const currentEmail = 'johndoe@email.com';
    
    /*
      VERIFY EMAIL MATCHES:
      Prevents accidental deletion
    */
    if (confirmEmail !== currentEmail) {
        showNotification('Email does not match your account email');
        return;
    }
    
    /*
      DOUBLE CONFIRMATION:
      confirm() = browser confirmation dialog
      Returns true if OK clicked, false if Cancel
      
      NESTED CONDITION:
      First if (email matches)
      Then if (confirm dialog OK)
      Both must be true to delete
      
      Like requiring two signatures for dangerous procedure
    */
    if (confirm('This will permanently delete your account. Are you absolutely sure?')) {
        
        showNotification('Account deletion request submitted');
        closeDeleteAccountModal();
        
        /*
          SIMULATE LOGOUT:
          In real app:
          1. Send delete request to server
          2. Server marks account for deletion
          3. Clear session
          4. Redirect to login
          
          Delay gives user time to see notification
        */
        setTimeout(() => {
            /*
              WINDOW.LOCATION.HREF:
              Navigates to different page
            */
            window.location.href = 'login.html';
        }, 2000);
    }
}

// ==========================================
// CONNECTED ACCOUNTS
// ==========================================

// ==========================================
// STEP 21: CONNECT EXTERNAL ACCOUNT
// ==========================================

/*
  CONNECT ACCOUNT FUNCTION:
  Links external account (Google, Facebook, etc.)
  
  PARAMETER:
  provider = service name ('google', 'facebook', 'apple')
  
  In real app, would use OAuth flow:
  1. Redirect to provider's auth page
  2. User grants permission
  3. Provider redirects back with token
  4. Store connection in database
*/
function connectAccount(provider) {
    
    /*
      CAPITALIZE PROVIDER NAME:
      'google' → 'Google'
      For display in notification
    */
    showNotification(`Connecting ${capitalizeFirst(provider)} account...`);
    
    /*
      SIMULATE CONNECTION:
      Pretend it takes 1.5 seconds to connect
    */
    setTimeout(() => {
        showNotification(`${capitalizeFirst(provider)} account connected successfully!`);
    }, 1500);
}

// ==========================================
// STEP 22: DISCONNECT EXTERNAL ACCOUNT
// ==========================================

/*
  DISCONNECT ACCOUNT FUNCTION:
  Removes link to external account
*/
function disconnectAccount(provider) {
    
    /*
      CONFIRMATION DIALOG:
      Prevents accidental disconnection
    */
    if (confirm(`Are you sure you want to disconnect your ${capitalizeFirst(provider)} account?`)) {
        showNotification(`${capitalizeFirst(provider)} account disconnected`);
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// ==========================================
// STEP 23: SHOW NOTIFICATION
// ==========================================

/*
  NOTIFICATION FUNCTION:
  Shows temporary message to user
  
  PARAMETER:
  message = text to display
*/
function showNotification(message) {
    
    // Get notification element (usually fixed position div)
    const notification = document.getElementById('notification');
    
    // Set message text
    notification.textContent = message;
    
    // Show notification (add active class)
    notification.classList.add('active');
    
    /*
      AUTO-HIDE:
      Remove notification after 3 seconds
      
      Like automatic timer on equipment
    */
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// ==========================================
// STEP 24: CAPITALIZE FIRST LETTER
// ==========================================

/*
  CAPITALIZE FUNCTION:
  Makes first letter uppercase, rest lowercase
  
  PARAMETER:
  string = input string
  
  RETURNS:
  Capitalized string
  
  EXAMPLES:
  'hello' → 'Hello'
  'HELLO' → 'Hello'
  'hELLO' → 'Hello'
*/
function capitalizeFirst(string) {
    
    /*
      STRING MANIPULATION:
      
      string.charAt(0)
      Gets character at position 0 (first character)
      
      .toUpperCase()
      Converts to uppercase
      
      string.slice(1)
      Gets substring from position 1 to end
      
      + = concatenation (joining strings)
      
      EXAMPLE:
      'hello'
      → 'h'.toUpperCase() = 'H'
      → 'ello' (from position 1)
      → 'H' + 'ello' = 'Hello'
      
      Like separating and processing sample components
    */
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// ==========================================
// STEP 25: SETUP MODAL CLOSE ON OUTSIDE CLICK
// ==========================================

/*
  MODAL CLOSE SETUP FUNCTION:
  Makes modals close when clicking outside them
  
  UX PATTERN:
  Clicking gray background (overlay) closes modal
  Clicking modal content keeps it open
*/
function setupModalClose() {
    
    /*
      GET ALL MODALS:
      Find every element with class 'modal'
    */
    const modals = document.querySelectorAll('.modal');
    
    /*
      ATTACH LISTENERS TO EACH:
    */
    modals.forEach(modal => {
        
        /*
          CLICK EVENT:
          
          IMPORTANT:
          e.target = element that was actually clicked
          modal = the modal element
          
          If e.target === modal:
          User clicked the modal backdrop (outside content)
          → Close modal
          
          If e.target !== modal:
          User clicked something inside modal (the content)
          → Keep modal open
          
          Like detecting if click was on container vs contents
        */
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// ==========================================
// STEP 26: INITIALIZE PAGE
// ==========================================

/*
  INIT FUNCTION:
  Sets up page when it loads
  Runs all initialization code
  
  Like preparing lab before starting work
*/
function init() {
    
    /*
      CONSOLE.LOG:
      Prints to browser console (F12)
      For debugging - confirms page loaded
    */
    console.log('Profile page loaded');
    
    /*
      UPDATE CART:
      Show current cart count in header
    */
    updateCartDisplay();
    
    /*
      SETUP MODALS:
      Attach click-outside-to-close functionality
    */
    setupModalClose();
    
    /*
      WELCOME MESSAGE:
      Show after slight delay for better UX
      Gives page time to render before notification
      
      500ms = 0.5 seconds
    */
    setTimeout(() => {
        showNotification('Welcome to your profile!');
    }, 500);
}

// ==========================================
// STEP 27: RUN INITIALIZATION WHEN DOM IS READY
// ==========================================

/*
  CONDITIONAL INITIALIZATION:
  
  document.readyState = current loading state of document
  
  THREE STATES:
  1. 'loading' = HTML still parsing
  2. 'interactive' = HTML parsed, resources loading
  3. 'complete' = Everything loaded
  
  WHY CHECK?
  If script runs before HTML is ready:
  - getElementById() returns null (element doesn't exist yet)
  - Code fails
  
  SOLUTION:
  If loading: wait for DOMContentLoaded event
  If already loaded: run init() immediately
  
  Like checking if equipment is ready before starting
*/
if (document.readyState === 'loading') {
    /*
      STILL LOADING:
      Wait for DOM to be ready
      
      DOMContentLoaded = fires when HTML is parsed
      (but before all images/stylesheets load)
    */
    document.addEventListener('DOMContentLoaded', init);
} else {
    /*
      ALREADY LOADED:
      Run initialization immediately
      
      This happens if script is loaded late
      or is async/defer
    */
    init();
}

// ==========================================
// STEP 28: CLOSE MODALS WITH ESCAPE KEY
// ==========================================

/*
  KEYBOARD EVENT LISTENER:
  Allows closing modals with Escape key
  
  UX IMPROVEMENT:
  Users expect Escape to close popups/modals
  Common pattern across all apps
*/
document.addEventListener('keydown', (e) => {
    
    /*
      CHECK KEY PRESSED:
      e.key = the key that was pressed
      
      'Escape' = Escape/Esc key
      
      Could also use:
      e.keyCode === 27 (old way)
      e.key === 'Esc' (some browsers)
    */
    if (e.key === 'Escape') {
        
        /*
          CLOSE ALL MODALS:
          Find every modal and remove active class
          
          This closes all open modals
          (Usually only one is open, but this handles all cases)
        */
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// ==========================================
// EXECUTION FLOW SUMMARY
// ==========================================

/*
  WHEN PAGE LOADS:
  
  1. JavaScript file executes top-to-bottom
  2. All functions are DEFINED (not executed)
  3. Check document.readyState
  4. Either wait for DOM or run init() immediately
  5. init() runs:
     - Console log message
     - Update cart display
     - Setup modal close handlers
     - Show welcome notification
  6. Keyboard listener is attached
  7. Page is now interactive
  
  WHEN USER INTERACTS:
  
  - Click "Edit" → toggleEditMode() → shows input fields
  - Change input → (nothing yet)
  - Click "Save" → saveChanges() → copies inputs to display
  - Click "Cancel" → cancelEdit() → discards changes
  - Upload picture → handlePictureUpload() → validates → reads → displays
  - Click checkbox → togglePreference() → shows notification
  - Click outside modal → setupModalClose handler → closes modal
  - Press Escape → keydown listener → closes all modals
  
  KEY PATTERNS:
  
  1. GUARD CLAUSES:
     Check conditions early, exit if invalid
     if (!valid) return;
     
  2. TOGGLE PATTERN:
     value = value === 'state1' ? 'state2' : 'state1'
     
  3. VALIDATION BEFORE ACTION:
     Check → Validate → Process → Feedback
     
  4. ASYNC FILE OPERATIONS:
     FileReader.onload = callback
     FileReader.readAsDataURL()
     
  5. MODAL PATTERN:
     Open → Add 'active' class
     Close → Remove 'active' class → Reset form
     
  6. NOTIFICATION PATTERN:
     Show message → Auto-hide after delay
     
  PROCEDURAL FLOW:
  Each function does ONE thing
  Functions call each other in sequence
  Clear step-by-step logic
  
  Like lab protocol:
  Step 1 → Step 2 → Step 3
  Each step complete before next begins
*/