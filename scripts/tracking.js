const url = new URL(window.location.href);
const orderId = url.searchParams.get('orderId');
const productId = url.searchParams.get('productId');

console.log(orderId, productId);

/*
  STATUS CODES
  0 = Preparing
  1 = Shipped
  2 = Delivered
*/

const progressLabels = document.querySelectorAll('.progress-label');
const progressBar = document.querySelector('.progress-bar');

// ==========================================
// WEIGHTED STATUS DISTRIBUTION
// ==========================================
/*
  Control the percentage of packages at each stage
  
  DISTRIBUTION:
  - 30% Preparing
  - 40% Shipped
  - 30% Delivered
  
  Adjust these numbers as needed
*/
function getRandomWeightedStatus() {
  const random = Math.random(); // 0 to 1
  
  /*
    BREAKDOWN:
    0.00 - 0.30 (30%) → Status 0 (Preparing)
    0.30 - 0.70 (40%) → Status 1 (Shipped)
    0.70 - 1.00 (30%) → Status 2 (Delivered)
  */
  if (random < 0.30) {
    return 0; // Preparing
  } else if (random < 0.70) {
    return 1; // Shipped
  } else {
    return 2; // Delivered
  }
}

// ----------------------------------------
// LOAD OR INITIALIZE ORDER STATUS
// ----------------------------------------

const STORAGE_KEY = `order-status-${orderId}-${productId}`;

let orderData = JSON.parse(localStorage.getItem(STORAGE_KEY));

if (!orderData) {
  // Assign weighted random status
  const randomStatus = getRandomWeightedStatus();
  
  orderData = {
    status: randomStatus,
    lastUpdated: Date.now()
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));
  
  // Log for debugging
  const statusNames = ['Preparing', 'Shipped', 'Delivered'];
  console.log(`Package ${productId} initialized: ${statusNames[randomStatus]}`);
}

// ----------------------------------------
// AUTO-PROGRESSION LOGIC (DISABLED)
// ----------------------------------------
/*
  Auto-progression is disabled to maintain assigned statuses
  Packages stay at their initial stage
  
  To enable progression, uncomment below:
*/


const TIME_TO_SHIP = 5000;      // 5 seconds
const TIME_TO_DELIVER = 10000;  // 10 seconds

const elapsedTime = Date.now() - orderData.lastUpdated;

if (elapsedTime > TIME_TO_DELIVER && orderData.status < 2) {
  orderData.status = 2;
  orderData.lastUpdated = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));

} else if (elapsedTime > TIME_TO_SHIP && orderData.status < 1) {
  orderData.status = 1;
  orderData.lastUpdated = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));
}


// ----------------------------------------
// UI UPDATE
// ----------------------------------------

// Remove current-status class from all labels
progressLabels.forEach(label =>
  label.classList.remove('current-status')
);

// Add current-status class to the active label
progressLabels[orderData.status].classList.add('current-status');

// Animate progress bar
progressBar.style.transition = 'width 0.6s ease';

// Set progress bar width based on status
if (orderData.status === 0) {
  progressBar.style.width = '33%';
} else if (orderData.status === 1) {
  progressBar.style.width = '66%';
} else {
  progressBar.style.width = '100%';
}

// ==========================================
// TESTING UTILITIES
// ==========================================

// Reset this specific package
function resetPackageStatus() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

// Reset all packages
function resetAllPackages() {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('order-status-')) {
      localStorage.removeItem(key);
    }
  });
  location.reload();
}

// Force set status (for testing)
function setPackageStatus(newStatus) {
  if (newStatus < 0 || newStatus > 2) {
    console.error('Invalid status. Use 0 (Preparing), 1 (Shipped), or 2 (Delivered)');
    return;
  }
  
  orderData.status = newStatus;
  orderData.lastUpdated = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));
  location.reload();
}

// Make functions globally available
window.resetPackageStatus = resetPackageStatus;
window.resetAllPackages = resetAllPackages;
window.setPackageStatus = setPackageStatus;

