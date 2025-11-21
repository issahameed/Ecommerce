document.addEventListener('DOMContentLoaded', () => {
  loadCart();
});

function loadCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const mainContent = document.getElementById('main-content');
  const cartCount = document.getElementById('cart-count');
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    mainContent.innerHTML = `<p class="text-center text-muted">Your cart is empty.</p>`;
    return;
  }

  let table = `
    <div class="table-responsive">
      <table class="table table-bordered align-middle">
        <thead class="table-primary">
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
  `;

  let grandTotal = 0;
  cart.forEach((item, index) => {
    const total = item.price * item.quantity;
    grandTotal += total;

    table += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.quantity}</td>
        <td>₹${total}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">
            <i class="fas fa-trash"></i> Remove
          </button>
        </td>
      </tr>
    `;
  });

  table += `
        </tbody>
      </table>
    </div>
    <div class="text-end fw-bold fs-5">Grand Total: ₹${grandTotal}</div>
  `;

  mainContent.innerHTML = table;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const removed = cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
  showToast(`${removed[0].name} removed from cart`);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast align-items-center text-bg-primary border-0';
  toast.role = 'alert';
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  document.querySelector('.toast-container').appendChild(toast);
  new bootstrap.Toast(toast, { delay: 2000 }).show();
}
