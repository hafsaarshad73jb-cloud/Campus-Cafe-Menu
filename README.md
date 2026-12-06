# Campus-Cafe-Menu
A React Native and Expo Router mobile application built for displaying the **Campus Corner Cafe** menu, rendering reusable menu item cards, and tracking a live customer order summary.

## Features

* **Menu Display (`Q1`):** Renders the cafe title, menu item count (`No items found` when empty), and menu items using `FlatList`.
* **Reusable Card Component (`Q2`):** Uses `MenuCard` to display item `name`, formatted price (`Rs. ...`), and optional `details` with a fallback (`No details yet`) when details are missing.
* **Order & Total Management (`Q3`):** Tracks selected item count (`Items: ...`) and running order total (`Total: Rs. ...`) on item press, with a `Clear Order` action to reset both values.

## Project Structure

```text
├── app/
│   └── index.js
├── components/
│   └── MenuCard.js
└── package.json
