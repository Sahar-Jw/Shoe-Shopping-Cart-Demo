# Shoe Shopping Cart Demo

## Overview
This is a simple, fully responsive **shoe e-commerce showcase website** built as a frontend demo. Users can browse a collection of 10 sneaker products, search for items, add them to a shopping cart (with discount support), view the cart details, remove items, and see live updates to item count and total price. Cart data persists across sessions using localStorage.


## Key Features
- **Product Catalog**: Grid of 10 products with images, titles, discounted prices (e.g., 50% OFF badges), and original prices.
- **Search**: Real-time filtering of products by name.
- **Shopping Cart**:
  - Add to cart (prevents duplicates).
  - Modal cart view with table (image, name, price, delete button).
  - Dynamic cart icon with item count badge.
  - Auto-calculated total price (applies discounts).
  - Delete items with UI/total updates.
- **Persistence**: Cart state saved to browser's localStorage.
- **Responsive Design**: Works on desktop/mobile with smooth animations and overlays.
- **No Backend**: Pure client-side demo.

## Technologies & Programs Used
- **HTML5**: Semantic structure.
- **CSS3**: Flexbox/Grid layouts, custom styling, Google Fonts (Montserrat & Roboto), responsive design.
- **Vanilla JavaScript (ES6+)**: DOM manipulation, event handling, array operations (filter, forEach, etc.), localStorage.
- **Assets**: SVG icons (cart, delete, logo), PNG/JPG product images.

## Quick Start
1. Open `index.html` in any modern web browser.
2. Browse/add products, search, and test the cart.
3. Refresh the page – your cart persists!

## Files
- `index.html`: Main page.
- `assets/style.css`: Styling.
- `assets/js/main.js`: All logic.
- `assets/img/`: Images & icons.

Built by Sahar Jwar.
