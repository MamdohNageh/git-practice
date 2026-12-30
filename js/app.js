// Draws the page and keeps the cart on screen.

function money(amount) {
    return amount.toFixed(2) + ' EGP';
}

function card(product) {
    return [
          '<article class="card">',
          '  <h2 class="card-name">' + product.name + '</h2>',
          '  <p class="card-price">' + money(product.price) + '</p>',
          '  <button type="button" class="add" data-id="' + product.id + '">Add to cart</button>',
          '</article>',
        ].join('\n');
}

function renderProducts() {
    document.getElementById('products').innerHTML = PRODUCTS.map(card).join('');
}

function renderCart() {
    const lines = cart.map((line) => {
          const product = findProduct(line.id);
          return '<li><span>' + product.name + ' × ' + line.quantity + '</span><span>' + money(lineTotal(line)) + '</span></li>';
    });

    document.getElementById('cart-lines').innerHTML =
          lines.length > 0 ? lines.join('') : '<li class="empty">Nothing yet. Add something above.</li>';

    document.getElementById('subtotal').textContent = money(subtotal());
    document.getElementById('tax').textContent = money(tax());
    document.getElementById('total').textContent = money(total());
}

document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    addToCart(Number(button.dataset.id));
    renderCart();
});

renderProducts();
renderCart();
