# Campus Corner Cafe — Mobile Menu App

A React Native (Expo Router) mobile application built for **CSI-513 Mobile Application Development (Assignment 1)** where students can browse the cafe menu, view item details, add items to their order, and calculate the live total.

## Features

- **Menu List (`Q1`):** Displays the cafe name (**Campus Corner Cafe**), total available menu items count (`5 items on the menu`), and handles empty menu states (`No items found`) using `FlatList`.
- **Reusable MenuCard Component (`Q2`):** Renders each food item's name, price formatted as `Rs. <price>`, and optional description with `"No details yet"` fallback inside a styled card.
- **Interactive Order Calculator (`Q3`):** Tapping any menu card updates the live selected item count (`Items: X`) and total price (`Total: Rs. Y`), with a **Clear Order** button (`handleClear`) to reset both back to zero.

## Project Structure

```text
campus-cafe-menu/
├── src/
│   ├── app/
│   │   └── index.js          # Main menu screen, FlatList, and order state
│   └── components/
│       └── MenuCard.js       # Reusable menu item card component
├── app.json
├── package.json
└── README.md
