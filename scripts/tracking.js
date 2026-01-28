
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

  // ----------------------------------------
  // LOAD OR INITIALIZE ORDER STATUS
  // ----------------------------------------

  const STORAGE_KEY = `order-status-${orderId}-${productId}`;

  let orderData = JSON.parse(localStorage.getItem(STORAGE_KEY));

  if (!orderData) {
    orderData = {
      status: 0,
      lastUpdated: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));
  }

  // ----------------------------------------
  // AUTO-PROGRESSION LOGIC
  // ----------------------------------------

  const TIME_TO_SHIP = Date.now();     // 5 seconds (demo)
  const TIME_TO_DELIVER = Date.now(); // 10 seconds (demo)

  const elapsedTime = Date.now() - orderData.lastUpdated;

  if (elapsedTime > TIME_TO_DELIVER) {
    orderData.status = 2;
  } else if (elapsedTime > TIME_TO_SHIP) {
    orderData.status = 1;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(orderData));

  // ----------------------------------------
  // UI UPDATE
  // ----------------------------------------

  progressLabels.forEach(label =>
    label.classList.remove('current-status')
  );

  progressLabels[orderData.status].classList.add('current-status');

  progressBar.style.transition = 'width 0.6s ease';

  if (orderData.status === 0) {
    progressBar.style.width = '33%';
  } else if (orderData.status === 1) {
    progressBar.style.width = '66%';
  } else {
    progressBar.style.width = '100%';
  }

