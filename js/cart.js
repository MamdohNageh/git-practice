// The cart and its maths. Prices are in EGP.

// The tax on this page is 10 percent.
const TAX_RATE = 10;

const cart = [];

function findProduct(id) {
    return PRODUCTS.find((product) => product.id === id);
}

// A sale price wins over the normal price.
function priceOf(product) {
    return product.salePrice !== undefined ? product.salePrice : product.price;
}

function addToCart(id) {
    const line = cart.find((item) => item.id === id);
    if (line) {
          line.quantity += 1;
          return;
    }
    cart.push({ id: id, quantity: 1 });
}

// What one line of the cart costs.
function lineTotal(line) {
    const product = findProduct(line.id);
    return priceOf(product);
}

function subtotal() {
    return cart.reduce((sum, line) => sum + lineTotal(line), 0);
}

function tax() {
    return subtotal() * TAX_RATE;
}

function total() {
    return subtotal() + tax();
}
