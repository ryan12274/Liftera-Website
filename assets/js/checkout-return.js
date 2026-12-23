if (location.hash === '#shopify') {
  document.querySelector('h1').textContent = 'Thank you for your order.';
} else {
  document.getElementById('return-checkout-status').textContent =
    'No checkout to verify. Return to Drop Chain to begin checkout.';
}
