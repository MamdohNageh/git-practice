# git-practice

A small products page for practising GitHub as a team of three.

The page lists four products with an **Add to cart** button and shows a subtotal,
10% tax and a total. It is plain HTML, CSS and JavaScript, with no build step and
no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## How it is built

| File | What it holds |
| --- | --- |
| `index.html` | The page: a products grid and the cart summary |
| `styles.css` | All the styling |
| `js/data.js` | The product list and their prices |
| `js/cart.js` | The cart: adding items, line totals, subtotal, tax, total |
| `js/app.js` | Draws the products and the cart on screen |

## The rules for this repo

1. `main` is protected. Nobody pushes to it directly.
2. Every change starts from an issue and a branch named after it.
3. Every change arrives through a pull request and one review.
4. Only the owner merges.
5. Pull before you start work, push before you stop.

## Known problems

The open issues list the bugs in this page. Fix one per branch.
