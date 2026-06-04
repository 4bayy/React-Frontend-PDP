# DECISIONS.md

## Overview

This document explains the key implementation decisions made while building the Product Detail Page (PDP), including trade-offs and areas that could be improved in a production environment.

---

## 1. Component-Based Structure

### Decision

The UI was split into smaller reusable components:

* ProductGallery
* ProductInfo
* SizeSelector
* Swatch
* QuantityPicker
* ProductDetails
* Button

### Why

This keeps responsibilities isolated and makes components easier to maintain, test, and reuse.

### Trade-off

For a small application, this introduces more files and prop passing than a single-page implementation, but the structure scales better as features grow.

---

## 2. TypeScript for Type Safety

### Decision

TypeScript interfaces are used for product and component props.

### Why

This catches type-related issues during development and improves editor support through autocomplete and type checking.

### Trade-off

There is additional boilerplate compared to plain JavaScript, especially when defining interfaces and prop types.

---

## 3. SCSS Modules Instead of CSS Frameworks

### Decision

SCSS Modules were used for styling.

### Why

* Locally scoped class names prevent style collisions.
* Easy to organize component-specific styles.
* Supports nesting and maintainable CSS structure.

### Trade-off

A utility framework such as Tailwind CSS could reduce the amount of custom CSS required and speed up UI development.

---

## 4. Local Component State

### Decision

React's useState hook manages:

* Selected color
* Selected size
* Quantity

### Why

The state is only required within the product page and does not need global access.

### Trade-off

As the application grows, lifting state or introducing Context API / Redux Toolkit may become necessary.

---

## 5. Cart Persistence Using localStorage

### Decision

Cart data is stored in browser localStorage and restored on page load.

### Why

This satisfies the requirement for cart persistence without introducing backend dependencies.

### Trade-off

* Data exists only in the current browser.
* No synchronization across devices.
* No support for authenticated user carts.

A production application would typically store cart data on the server after login.

---

## 6. Variant Selection Based on Size

### Decision

Stock availability is currently determined by the selected size.

### Why

The provided mock data structure is simple and sufficient for demonstrating inventory handling.

### Trade-off

Real e-commerce platforms often track inventory by both color and size combinations. The current implementation does not support that level of granularity.

---

## 7. Disabled Add to Cart for Sold-Out Variants

### Decision

The Add to Cart button remains visible but becomes disabled when stock is unavailable.

### Why

Users can still see the intended action while receiving clear feedback that the selected variant cannot be purchased.

### Trade-off

Some e-commerce sites choose to hide unavailable actions completely. Keeping the button visible was considered better for discoverability.

---

## 8. Mock Data Instead of API Integration

### Decision

Product information is loaded from local mock data.

### Why

The focus of the assignment is the front-end implementation rather than backend integration.

### Trade-off

The application does not demonstrate loading states, API error handling, or server-side inventory updates.

---

## What I Would Improve Next

* Add Redux Toolkit for cart management.
* Introduce API integration using Axios or React Query.
* Support inventory by color + size combinations.
* Add unit tests using Vitest and React Testing Library.
* Implement image zoom on desktop.
* Improve accessibility with ARIA labels and keyboard navigation.
* Add toast notifications for cart actions.
