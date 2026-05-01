# Alona&Jack Fish Retail Website

A responsive fish retail web application for showcasing available products, guiding customers to the store location, and managing product/catalog content through an admin interface.

## What the Application Does

- Displays fish products with image, price, and stock status.
- Lets customers filter products by category.
- Opens a “Visit Our Store” modal with:
  - map location
  - store details
  - current fish availability
  - delivery contact information
- Provides a Quick Delivery Inquiry form for customer requests.

## Admin Capabilities

When logged in as admin, the app switches to admin-focused management mode and allows:

- Product management
  - add product
  - edit product details
  - delete product
- Category management
  - add category
  - edit category name
  - delete category (with safety checks)
- Delivery contact management
  - update phone number
  - update email address used across delivery/contact sections

## Core User Experience

- Mobile-first responsive layout
- Clean visual design with readable content sections
- Simple action flow for browsing products and contacting the store
- Confirmation prompts for important admin actions (save, add, delete)
- Instant UI updates after admin changes

## Data Behavior

- Product, category, contact, and admin session changes are stored in browser local storage.
- Changes persist across refreshes on the same browser/device.

## Application Sections

- Hero / Today’s Fresh Picks
- Featured Fish Products
- Visit Our Store Modal
- Contact Us for Deliveries
- Quick Delivery Inquiry
- Admin Product Manager
- Admin Category Manager
- Admin Delivery Contact Manager
