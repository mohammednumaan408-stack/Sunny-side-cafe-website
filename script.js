const addButtons = document.querySelectorAll('.add-button');
let orderItems = [];

addButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    orderItems.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });
    showOrder();
  });
});

function showOrder() {
  const message = document.getElementById('order-message');
  const totalText = document.getElementById('order-total');
  if (!message || !totalText) return;

  if (orderItems.length === 0) {
    message.textContent = 'Your order is empty.';
  } else {
    const names = orderItems.map(function (item) { return item.name; });
    message.textContent = 'Added: ' + names.join(', ');
  }

  const total = orderItems.reduce(function (sum, item) { return sum + item.price; }, 0);
  totalText.textContent = 'Items: ' + orderItems.length + ' | Total: $' + total;
}

const placeOrderButton = document.getElementById('place-order');
if (placeOrderButton) {
  placeOrderButton.addEventListener('click', function () {
    const message = document.getElementById('order-message');
    if (orderItems.length === 0) {
      message.textContent = 'Please add an item before placing your order.';
    } else {
      message.textContent = 'Thank you! Your order has been placed.';
      orderItems = [];
      document.getElementById('order-total').textContent = 'Items: 0 | Total: $0';
    }
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    document.getElementById('form-response').textContent = 'Thanks, ' + name + '! Your message is ready.';
    contactForm.reset();
  });
}
