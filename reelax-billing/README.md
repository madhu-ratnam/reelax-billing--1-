# Reelax - Billing & Checkout UI

A pixel-perfect React JS implementation of the Reelax billing/checkout page based on the provided Figma design.

## Tech Stack
- React JS (Create React App)
- Pure CSS (component-level styles, no external UI libraries)

## Features
- **Navbar** — Search bar, Upgrade & Create Campaign buttons
- **Billing Information Form** — Company name, email, GST/PAN (optional), address fields with state/city dropdowns
- **Order Summary Panel** — Plan details, wallet balance apply, coupon codes (WELCOME20 / ANNUAL50), live price breakdown with 18% GST, Proceed to Payment
- **Responsive** — Two-column desktop, single column on mobile

## Getting Started

```bash
npm install
npm start        # dev server
npm run build    # production build
```

## Project Structure

```
src/
  components/
    Navbar.js / Navbar.css
    CheckoutPage.js / CheckoutPage.css
    BillingForm.js / BillingForm.css
    OrderSummary.js / OrderSummary.css
  App.js
  index.css
```

## Design Reference
Figma: https://www.figma.com/design/MKdNApMQd3YFkR1DgFaTwS/Assignment?node-id=0-3
