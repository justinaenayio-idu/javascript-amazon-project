import {cart} from '../../data/cart.js';
import { getProduct } from '../../data/products.js';  
import {getDeliveryOption} from '../../data/deliveryOptions.js';
import { formatCurrency } from '../utils/money.js';
import { addOrder } from '../../data/orders.js';

//render payment summary
export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  //Calculating product prices and shipping prices
 cart.forEach((cartItem) => {
  const product = getProduct(cartItem.productId);
  productPriceCents += product.priceCents * cartItem.quantity;

  //Adds shipping cost from the selected delivery option to shippingPriceCents.
  const deliveryOption = getDeliveryOption(cartItem.deliveryOptionsId);
  shippingPriceCents += deliveryOption.priceCents;
 });

 //Calculating totals and taxes
 const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
 const taxCents = totalBeforeTaxCents * 0.1;
 const totalCents = totalBeforeTaxCents + taxCents;

 //Generating HTML for the summary
 const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (3):</div>
      <div class="payment-summary-money">
        $${formatCurrency(productPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">
        $${formatCurrency(shippingPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCurrency(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalCents)}
      </div>
    </div>

    <button class="place-order-button button-primary
      js-place-order-button">
      Place your order
    </button>
 `;
 
 //Injecting HTML into DOM
  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;

  document.querySelector('.js-place-order-button')
    .addEventListener('click', async () => {
      try {
        const response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cart: cart
        })
      });

      const order = await response.json();
      addOrder(order);

      } catch (error) {
        console.log('Unexpected error placing order:', error);
      }
      
      window.location.href = 'paymentOptions.html';
    });
}