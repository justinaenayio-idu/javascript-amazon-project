// ==========================================
// STEP 1: INITIALIZE PAYMENT METHODS DATA
// ==========================================

/*
  DATA STRUCTURE:
  Array of payment method objects
  
  'let' = variable that can be reassigned
  We'll modify this array (add/remove payments)
  
  Like maintaining a list of available reagents
*/
let paymentMethods = [
    /*
      FIRST PAYMENT METHOD OBJECT:
      Contains all information about one payment method
      
      OBJECT PROPERTIES:
      - id: unique identifier (number)
      - type: card type (string: 'visa', 'mastercard', etc.)
      - lastFour: last 4 digits of card (string)
      - expiry: expiration date (string: 'MM/YYYY')
      - isDefault: is this the default payment? (boolean: true/false)
      - holderName: cardholder name (string)
    */
    {
        id: 1,
        type: 'visa',
        lastFour: '4321',
        expiry: '08/2026',
        isDefault: true,  // This is the default payment
        holderName: 'John Doe'
    },
    {
        id: 2,
        type: 'mastercard',
        lastFour: '8765',
        expiry: '05/2025',
        isDefault: false,  // Not default
        holderName: 'John Doe'
    }
];

/*
  SELECTED PAYMENT ID:
  Tracks which payment method is currently selected for checkout
  
  Different from "default":
  - Default = used by default for all future orders
  - Selected = chosen for THIS order only
  
  Like having a preferred pipette (default) vs the one you're using now (selected)
*/
let selectedPaymentId = 1; // Default selected payment

// ==========================================
// STEP 2: RENDER ALL PAYMENT METHODS
// ==========================================

/*
  MAIN RENDERING FUNCTION:
  Displays all payment methods on the page
  
  Called whenever:
  - Page loads
  - Payment added
  - Payment deleted
  - Default changed
  - Selection changed
*/
function renderPaymentMethods() {
    /*
      GET CONTAINER ELEMENT:
      document.getElementById('id')
      
      Finds the div where payment cards will be inserted
      This div is in the HTML with id="paymentMethodsContainer"
    */
    const container = document.getElementById('paymentMethodsContainer');
    
    /*
      CLEAR EXISTING CONTENT:
      innerHTML = ''
      
      Removes all existing HTML inside container
      Like clearing a workspace before starting new procedure
      
      WHY? So we don't duplicate cards on re-render
    */
    container.innerHTML = '';

    /*
      LOOP THROUGH EACH PAYMENT METHOD:
      .forEach(method => { ... })
      
      For each payment method object, create and add a card
    */
    paymentMethods.forEach(method => {
        /*
          CREATE CARD ELEMENT:
          Calls createPaymentCard function with method data
          Returns a DOM element (div)
        */
        const card = createPaymentCard(method);
        
        /*
          ADD CARD TO PAGE:
          container.appendChild(card)
          
          Inserts the card element into the container
          Now it appears on the page
        */
        container.appendChild(card);
    });
}

// ==========================================
// STEP 3: CREATE A SINGLE PAYMENT CARD ELEMENT
// ==========================================

/*
  CARD CREATION FUNCTION:
  Builds the HTML for one payment method card
  
  PARAMETER:
  method = one payment method object from the array
  
  RETURNS:
  DOM element (div) containing the card HTML
*/
function createPaymentCard(method) {
    
    /*
      CREATE DIV ELEMENT:
      document.createElement('div')
      
      Creates new <div> element in memory (not yet on page)
    */
    const card = document.createElement('div');
    
    /*
      SET CLASS NAME:
      TEMPLATE LITERAL with TERNARY OPERATOR
      
      `payment-card ${condition ? 'class-if-true' : 'class-if-false'}`
      
      TERNARY OPERATOR:
      condition ? valueIfTrue : valueIfFalse
      
      Like: if (condition) { return valueIfTrue; } else { return valueIfFalse; }
      
      BREAKDOWN:
      method.id === selectedPaymentId
      - If true: add 'selected' class
      - If false: add empty string (no extra class)
      
      RESULT EXAMPLES:
      If selected: className = "payment-card selected"
      If not: className = "payment-card "
      
      CSS will style 'selected' cards differently (highlight border, etc.)
    */
    card.className = `payment-card ${method.id === selectedPaymentId ? 'selected' : ''}`;
    
    /*
      ONCLICK EVENT:
      card.onclick = () => functionCall
      
      Sets entire card as clickable
      Clicking anywhere on card selects this payment method
      
      ARROW FUNCTION:
      () => selectPayment(method.id)
      
      When card clicked, calls selectPayment with this method's ID
    */
    card.onclick = () => selectPayment(method.id);

    /*
      GET ICON INFORMATION:
      Calls function to get appropriate icon and display name
      Returns object: {icon: 'fa-class', name: 'Display Name'}
    */
    const iconInfo = getPaymentIcon(method.type);

    /*
      SET CARD HTML:
      TEMPLATE LITERAL (backticks)
      
      Creates complex HTML string with JavaScript values embedded
    */
    card.innerHTML = `
        <!--
          PAYMENT ICON:
          ${iconInfo.icon} = inserts Font Awesome icon class
          Example: "fab fa-cc-visa"
        -->
        <i class="${iconInfo.icon} payment-icon"></i>
        
        <!--
          PAYMENT INFORMATION SECTION:
        -->
        <div class="payment-info">
            <!--
              CARD TITLE:
              ${iconInfo.name} = "Visa", "Mastercard", etc.
              ${method.lastFour} = last 4 digits
              
              Result: "Visa ending in 4321"
            -->
            <h4>${iconInfo.name} ending in ${method.lastFour}</h4>
            
            <!--
              SUBTITLE:
              TERNARY OPERATOR in template literal
              
              ${method.expiry ? 'Expires ' + method.expiry : method.holderName}
              
              If method.expiry exists: show "Expires 08/2026"
              If not (null/undefined): show "john@email.com" (holderName)
              
              This handles both cards (have expiry) and PayPal (no expiry)
            -->
            <p>${method.expiry ? 'Expires ' + method.expiry : method.holderName}</p>
        </div>
        
        <!--
          DEFAULT BADGE:
          CONDITIONAL RENDERING with template literal
          
          ${condition ? 'html' : ''}
          
          If method.isDefault is true: show badge HTML
          If false: show empty string (nothing)
          
          This is how we show/hide elements based on data
        -->
        ${method.isDefault ? '<span class="payment-badge badge-default">Default</span>' : ''}
        
        <!--
          SELECTED BADGE:
          Shows if this payment is currently selected
        -->
        ${method.id === selectedPaymentId ? '<span class="payment-badge badge-selected">Selected</span>' : ''}
        
        <!--
          ACTION BUTTONS SECTION:
          
          onclick="event.stopPropagation()"
          IMPORTANT!
          
          Stops click event from bubbling up to card
          Without this:
          1. User clicks "Remove" button
          2. Button click fires
          3. Event bubbles up to card
          4. Card onclick fires (selects payment)
          5. WRONG! We wanted to delete, not select
          
          stopPropagation prevents step 3-4
          
          Like using a barrier to prevent cross-contamination
        -->
        <div class="payment-actions" onclick="event.stopPropagation()">
            
            <!--
              SET DEFAULT BUTTON:
              CONDITIONAL RENDERING
              
              Only show if NOT already default
              If already default, no need for "Set Default" button
              
              !method.isDefault = "NOT default"
              
              onclick="setAsDefault(${method.id})"
              Calls function with this payment's ID when clicked
            -->
            ${!method.isDefault ? `<button class="action-btn" onclick="setAsDefault(${method.id})">
                <i class="fas fa-star"></i> Set Default
            </button>` : ''}
            
            <!--
              REMOVE BUTTON:
              Always shown (can remove any payment)
              
              onclick="deletePayment(${method.id})"
            -->
            <button class="action-btn delete-btn" onclick="deletePayment(${method.id})">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;

    /*
      RETURN THE CARD:
      Function returns the completed card element
      Can now be added to the page
    */
    return card;
}

// ==========================================
// STEP 4: GET ICON AND NAME BASED ON PAYMENT TYPE
// ==========================================

/*
  ICON LOOKUP FUNCTION:
  Returns appropriate icon and name for each payment type
  
  PARAMETER:
  type = payment type string ('visa', 'mastercard', etc.)
  
  RETURNS:
  Object with icon and name properties
*/
function getPaymentIcon(type) {
    
    /*
      LOOKUP OBJECT:
      Object used as a dictionary/map
      
      KEY = payment type
      VALUE = object with icon and name
      
      STRUCTURE:
      {
        'key': {property: value},
        'key2': {property: value}
      }
      
      Like a reference table in a lab manual
    */
    const icons = {
        'visa': { 
            icon: 'fab fa-cc-visa',  // Font Awesome Visa icon
            name: 'Visa' 
        },
        'mastercard': { 
            icon: 'fab fa-cc-mastercard', 
            name: 'Mastercard' 
        },
        'amex': { 
            icon: 'fab fa-cc-amex', 
            name: 'American Express' 
        },
        'paypal': { 
            icon: 'fab fa-paypal', 
            name: 'PayPal' 
        },
        'bank': { 
            icon: 'fas fa-university',  // Bank building icon
            name: 'Bank Account' 
        }
    };
    
    /*
      LOOKUP WITH FALLBACK:
      icons[type] || defaultValue
      
      BRACKET NOTATION:
      icons[type] = access property by variable
      
      If type = 'visa', icons[type] = icons['visa'] = {icon: ..., name: ...}
      
      || = OR operator (fallback)
      If icons[type] doesn't exist (undefined), use default
      
      DEFAULT:
      { icon: 'fas fa-credit-card', name: 'Card' }
      Generic card icon for unknown types
      
      Like having a default reagent if specific one isn't available
    */
    return icons[type] || { icon: 'fas fa-credit-card', name: 'Card' };
}

// ==========================================
// STEP 5: SELECT A PAYMENT METHOD
// ==========================================

/*
  SELECTION FUNCTION:
  Marks a payment method as selected for current order
  
  PARAMETER:
  id = the payment method ID to select
*/
function selectPayment(id) {
    
    /*
      UPDATE SELECTED ID:
      Store which payment is selected
    */
    selectedPaymentId = id;
    
    /*
      RE-RENDER:
      Refresh the display to show new selection
      Cards will show/hide "Selected" badges accordingly
    */
    renderPaymentMethods();
    
    /*
      USER FEEDBACK:
      Show notification that selection was successful
    */
    showNotification('Payment method selected');
}

// ==========================================
// STEP 6: SET PAYMENT AS DEFAULT
// ==========================================

/*
  SET DEFAULT FUNCTION:
  Makes a payment method the default for all future orders
  
  PARAMETER:
  id = payment method ID to make default
*/
function setAsDefault(id) {
    
    /*
      REMOVE DEFAULT FROM ALL:
      .forEach(method => method.isDefault = false)
      
      Loop through all payment methods
      Set each one's isDefault to false
      
      This ensures only ONE payment is default
      
      Like ensuring only one sample is marked as control
    */
    paymentMethods.forEach(method => method.isDefault = false);
    
    /*
      FIND THE PAYMENT METHOD:
      .find(m => m.id === id)
      
      Searches array for payment with matching ID
      Returns the payment object or undefined
      
      m => m.id === id
      - m = each payment method in loop
      - m.id === id = check if IDs match
    */
    const method = paymentMethods.find(m => m.id === id);
    
    /*
      IF FOUND:
      Set as default and re-render
    */
    if (method) {
        method.isDefault = true;
        renderPaymentMethods();
        showNotification('Default payment method updated');
    }
}

// ==========================================
// STEP 7: DELETE A PAYMENT METHOD
// ==========================================

/*
  DELETE FUNCTION:
  Removes a payment method from the list
  
  PARAMETER:
  id = payment method ID to delete
*/
function deletePayment(id) {
    
    /*
      CHECK MINIMUM REQUIREMENT:
      Must have at least one payment method
      
      .length = number of items in array
      
      Prevent deleting last payment
    */
    if (paymentMethods.length === 1) {
        showNotification('You must have at least one payment method');
        return; // Exit function (don't delete)
    }

    /*
      CONFIRM DIALOG:
      confirm('message')
      
      Shows browser confirmation dialog
      Returns true if user clicks OK
      Returns false if user clicks Cancel
      
      Like getting verbal confirmation before discarding sample
    */
    if (confirm('Are you sure you want to remove this payment method?')) {
        
        /*
          FILTER OUT THE PAYMENT:
          .filter(m => m.id !== id)
          
          FILTER METHOD:
          Creates NEW array with only items where function returns true
          
          m => m.id !== id
          - m = each payment in loop
          - m.id !== id = keep if ID does NOT match
          
          !== = NOT equal to
          
          RESULT: New array without the deleted payment
          
          EXAMPLE:
          Before: [{id:1}, {id:2}, {id:3}]
          Delete id=2
          After: [{id:1}, {id:3}]
          
          Like filtering out contaminated samples
        */
        paymentMethods = paymentMethods.filter(m => m.id !== id);
        
        /*
          CHECK IF DELETED THE SELECTED PAYMENT:
          If yes, select the first payment instead
        */
        if (selectedPaymentId === id) {
            /*
              ARRAY INDEX ACCESS:
              array[0] = first item
              array[1] = second item
              etc.
              
              Arrays are zero-indexed (start counting at 0)
            */
            selectedPaymentId = paymentMethods[0].id;
        }
        
        /*
          CHECK IF DELETED THE DEFAULT:
          .some(m => m.isDefault)
          
          SOME METHOD:
          Returns true if ANY item makes function return true
          Returns false if ALL items make function return false
          
          Checks: "Does any payment have isDefault = true?"
          
          ! = NOT operator
          !paymentMethods.some(m => m.isDefault)
          = "No payment has isDefault = true"
          = "We need to set a new default"
        */
        if (!paymentMethods.some(m => m.isDefault)) {
            paymentMethods[0].isDefault = true;
        }
        
        // Refresh display and notify
        renderPaymentMethods();
        showNotification('Payment method removed');
    }
}

// ==========================================
// STEP 8: OPEN ADD PAYMENT MODAL
// ==========================================

/*
  OPEN MODAL FUNCTION:
  Shows the "Add Payment" popup form
*/
function openAddPaymentModal() {
    /*
      ADD 'ACTIVE' CLASS:
      Makes modal visible
      
      CSS: .modal { display: none; }
      CSS: .modal.active { display: block; }
      
      Adding 'active' class triggers CSS to show modal
    */
    document.getElementById('addPaymentModal').classList.add('active');
}

// ==========================================
// STEP 9: CLOSE ADD PAYMENT MODAL
// ==========================================

/*
  CLOSE MODAL FUNCTION:
  Hides the modal and resets the form
*/
function closeAddPaymentModal() {
    /*
      REMOVE 'ACTIVE' CLASS:
      Hides modal
    */
    document.getElementById('addPaymentModal').classList.remove('active');
    
    /*
      RESET FORM:
      .reset()
      
      Built-in form method
      Clears all input fields back to default values
      
      Like cleaning equipment after use
    */
    document.getElementById('addPaymentForm').reset();
    
    /*
      HIDE FORM FIELDS:
      Custom function to hide card/PayPal/bank sections
    */
    hideAllFormFields();
}

// ==========================================
// STEP 10: UPDATE FORM FIELDS BASED ON PAYMENT TYPE
// ==========================================

/*
  FORM FIELD SWITCHER:
  Shows different input fields based on selected payment type
  
  Called when user selects payment type from dropdown
*/
function updateFormFields() {
    
    /*
      GET SELECTED PAYMENT TYPE:
      .value = gets selected value from dropdown
    */
    const paymentType = document.getElementById('paymentType').value;
    
    /*
      HIDE ALL SECTIONS FIRST:
      Start with clean slate
    */
    hideAllFormFields();

    /*
      SHOW APPROPRIATE SECTION:
      
      IF STATEMENT CHAIN:
      if (condition1) {
        // do this
      } else if (condition2) {
        // do that
      } else if (condition3) {
        // do other thing
      }
      
      Only ONE section will be shown
    */
    
    // For credit/debit cards: show card fields
    if (paymentType === 'visa' || paymentType === 'mastercard' || paymentType === 'amex') {
        /*
          SHOW ELEMENT:
          .style.display = 'block'
          
          Inline style that overrides CSS
          Makes element visible
        */
        document.getElementById('cardFields').style.display = 'block';
        
    // For PayPal: show PayPal email field
    } else if (paymentType === 'paypal') {
        document.getElementById('paypalFields').style.display = 'block';
        
    // For bank account: show bank fields
    } else if (paymentType === 'bank') {
        document.getElementById('bankFields').style.display = 'block';
    }
}

// ==========================================
// STEP 11: HIDE ALL FORM FIELD SECTIONS
// ==========================================

/*
  HIDE ALL FUNCTION:
  Utility function to hide all payment-specific fields
*/
function hideAllFormFields() {
    /*
      SET DISPLAY TO NONE:
      Hides elements
      
      Three sections:
      1. Card fields (number, expiry, CVV)
      2. PayPal fields (email)
      3. Bank fields (account number, routing)
    */
    document.getElementById('cardFields').style.display = 'none';
    document.getElementById('paypalFields').style.display = 'none';
    document.getElementById('bankFields').style.display = 'none';
}

// ==========================================
// STEP 12: ADD NEW PAYMENT METHOD
// ==========================================

/*
  ADD PAYMENT FUNCTION:
  Processes form submission and adds new payment method
  
  PARAMETER:
  event = form submit event object
*/
function addPaymentMethod(event) {
    
    /*
      PREVENT DEFAULT:
      Stops form from submitting normally (which would refresh page)
      We'll handle submission with JavaScript
    */
    event.preventDefault();
    
    /*
      GET SELECTED PAYMENT TYPE:
    */
    const paymentType = document.getElementById('paymentType').value;
    
    /*
      CREATE BASE PAYMENT OBJECT:
      Object that will be added to paymentMethods array
      
      All payment types have these properties
    */
    let newPayment = {
        /*
          UNIQUE ID:
          Date.now() = current timestamp in milliseconds
          
          Guaranteed unique (changes every millisecond)
          
          Like using timestamp for sample ID
        */
        id: Date.now(),
        type: paymentType,
        isDefault: false  // New payments aren't default by default
    };

    /*
      ADD TYPE-SPECIFIC DATA:
      Different payment types need different information
    */
    
    // FOR CREDIT/DEBIT CARDS:
    if (paymentType === 'visa' || paymentType === 'mastercard' || paymentType === 'amex') {
        
        // Get card number from form
        const cardNumber = document.getElementById('cardNumber').value;
        
        /*
          GET LAST 4 DIGITS:
          string.slice(-4)
          
          SLICE METHOD:
          .slice(start, end)
          Extracts part of string
          
          Negative numbers count from end:
          -4 = start 4 positions from end
          No end = go to end of string
          
          EXAMPLE:
          "1234567890123456".slice(-4) = "3456"
          
          SECURITY: Only store last 4 digits, not full number
          
          Like recording only sample ID suffix, not full tracking number
        */
        newPayment.lastFour = cardNumber.slice(-4);
        
        newPayment.expiry = document.getElementById('expiryDate').value;
        newPayment.holderName = document.getElementById('cardName').value;
        
    // FOR PAYPAL:
    } else if (paymentType === 'paypal') {
        
        const email = document.getElementById('paypalEmail').value;
        
        /*
          EXTRACT USERNAME FROM EMAIL:
          email.split('@')[0]
          
          STRING SPLIT:
          string.split('separator')
          Splits string into array at separator
          
          EXAMPLE:
          "john.doe@example.com".split('@')
          = ["john.doe", "example.com"]
          
          [0] = first element = "john.doe"
          .slice(-4) = last 4 characters = ".doe"
          
          Creates a "last 4" identifier from email username
        */
        newPayment.lastFour = email.split('@')[0].slice(-4);
        
        newPayment.holderName = email;  // Store full email
        newPayment.expiry = null;  // PayPal doesn't have expiry
        
    // FOR BANK ACCOUNT:
    } else if (paymentType === 'bank') {
        
        const accountNumber = document.getElementById('accountNumber').value;
        newPayment.lastFour = accountNumber.slice(-4);
        newPayment.holderName = document.getElementById('accountName').value;
        newPayment.expiry = null;  // Bank accounts don't have expiry
    }

    /*
      ADD TO ARRAY:
      .push(item)
      Adds new payment to end of array
    */
    paymentMethods.push(newPayment);
    
    /*
      UPDATE DISPLAY:
      Re-render to show new payment
    */
    renderPaymentMethods();
    
    /*
      CLOSE MODAL:
      Hide form and reset fields
    */
    closeAddPaymentModal();
    
    /*
      USER FEEDBACK:
      Show success message
    */
    showNotification('Payment method added successfully');
}

// ==========================================
// STEP 13: SHOW NOTIFICATION
// ==========================================

/*
  NOTIFICATION FUNCTION:
  Shows temporary message to user
  
  PARAMETER:
  message = text to display
*/
function showNotification(message) {
    
    /*
      GET NOTIFICATION ELEMENT:
      Usually a div positioned in corner of screen
    */
    const notification = document.getElementById('notification');
    
    /*
      SET MESSAGE TEXT:
    */
    notification.textContent = message;
    
    /*
      SHOW NOTIFICATION:
      Add 'active' class to make visible
      CSS handles the animation (slide in, fade in, etc.)
    */
    notification.classList.add('active');
    
    /*
      AUTO-HIDE AFTER 3 SECONDS:
      setTimeout(() => { code }, 3000)
      
      3000 milliseconds = 3 seconds
      
      Automatically removes notification after delay
    */
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// ==========================================
// STEP 14: INITIALIZE ON PAGE LOAD
// ==========================================

/*
  INITIAL RENDER:
  Call renderPaymentMethods() immediately
  
  No event listener needed - just run it
  
  This displays the initial payment methods when page loads
  
  Like setting up initial conditions at start of experiment
*/
renderPaymentMethods();

// ==========================================
// EXECUTION FLOW SUMMARY
// ==========================================

/*
  WHEN PAGE LOADS:
  
  1. JavaScript file loads and runs top-to-bottom
  2. paymentMethods array is created with 2 payment methods
  3. selectedPaymentId is set to 1
  4. All functions are DEFINED (not executed yet)
  5. renderPaymentMethods() is CALLED at bottom
     - Clears container
     - Loops through paymentMethods array
     - Creates card for each payment
     - Adds cards to page
  6. Page is now interactive
  
  WHEN USER INTERACTS:
  
  - Click card → selectPayment(id) → updates selection → re-renders
  - Click "Set Default" → setAsDefault(id) → updates default → re-renders
  - Click "Remove" → deletePayment(id) → confirms → filters array → re-renders
  - Click "Add Payment" → openAddPaymentModal() → shows modal
  - Select payment type → updateFormFields() → shows/hides fields
  - Submit form → addPaymentMethod() → adds to array → re-renders → closes modal
  
  KEY PATTERN:
  Data change → Re-render → Display updates
  
  SINGLE SOURCE OF TRUTH:
  paymentMethods array = master data
  Display always reflects current array state
  
  Like maintaining experiment log:
  Update log → Display reflects current state
  
  IMPORTANT CONCEPTS:
  1. Data-driven UI (array → display)
  2. Immutable operations (filter creates new array)
  3. Conditional rendering (ternary operators)
  4. Event handling (onclick, onsubmit)
  5. DOM manipulation (createElement, appendChild)
  6. String methods (slice, split)
  7. Array methods (forEach, find, filter, some, push)
*/