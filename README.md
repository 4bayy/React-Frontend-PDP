# React-Frontend-PDP

# React Product Detail Page

## Overview

This project is a responsive Product Detail Page (PDP) built with React, TypeScript, and SCSS Modules. It provides a modern e-commerce product experience including image gallery, color and size selection, quantity management, cart functionality, and responsive layouts for desktop and mobile devices.
---

## Setup Instructions

### Prerequisites

* Node.js (v18+ recommended)
* npm or yarn

### Installation

```bash
git clone <repository-url>
cd React-Frontend-PDP
npm install
```

### Run Development Server

```bash
npm run dev
```

Application will be available at:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```



## Design Decisions

### Component-Based Architecture

The application is split into reusable components:

* Product Gallery
* Product Information
* Color Swatches
* Size Selector
* Quantity Picker
* Product Details
* Button Components

This improves maintainability and scalability.

### TypeScript

TypeScript is used for:

* Type safety
* Better developer experience
* Reduced runtime errors
* Improved maintainability

### SCSS Modules

SCSS Modules were chosen because they:

* Prevent CSS class collisions
* Improve style encapsulation
* Support nesting and reusable styling patterns

### Local State Management

React hooks (`useState`) are used for:

* Selected color
* Selected size
* Quantity
* Product variant selection

Global state management libraries were intentionally avoided to keep the solution lightweight.

### Responsive Design

The page supports:

* Desktop layouts
* Mobile layouts

Size selectors and image galleries adapt based on screen size.

### Cart Persistence

Cart data is stored in `localStorage` and rehydrated on page load to preserve user selections across browser refreshes.

---

## Features Implemented

* Product image gallery
* Thumbnail navigation
* Color selection
* Size selection
* Quantity picker
* Sale price calculation
* Stock status handling
* Disabled Add to Cart for sold-out variants
* Responsive design
* LocalStorage cart persistence
* Product details and reviews section

---

## Known Trade-offs

### No Backend Integration

The project uses static/mock product data. In a production application, product information, inventory, and cart operations would be retrieved from APIs.

### LocalStorage-Based Cart

Cart persistence is implemented using browser localStorage. This works well for guest users but would typically be synchronized with a backend service for authenticated users.


### No Authentication

The application does not include user login or account-based cart synchronization.

### No State Management Library

Redux Toolkit or Context API was not introduced to keep the implementation focused and lightweight. For larger applications, centralized state management would be useful.

---


## Optimisation For Light House Score
Added Screenshot in Doc Folder
* Used Memmoisation to avoid recalculation of salesprice 
```bash
  const calculateSalePrice = React.useMemo(() => {
    return (price: number, discount: number) => {
      const salePrice = price - (price * discount) / 100;
      return salePrice;
    };
  }, [product.price, product.discountPercentage]);

```
* Lazy Loaded Images 
* Added Accesebiltiy to Button and tags

## Tech Stack

* React
* TypeScript
* SCSS Modules
* Vite
