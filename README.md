# Alona&Jack Fish Retail Website

Modern, responsive website template for showcasing fish products, store location, and delivery contact details.

## Included Features

- Hero section and premium visual styling
- Product cards with category filters
- Availability badges (`In Stock`, `Limited`, `Out of Stock`)
- Admin login and product management panel (edit name, price, category, status, image URL)
- `Visit Our Store` button that opens a modal with:
  - Embedded map
  - Store address and hours
  - Fish currently available list
  - Delivery contact details
- Delivery inquiry form with front-end validation
- Mobile-first layout, semantic HTML, and accessibility considerations

## How to Customize

### Admin login (for editing products)

Use the `Login` button on the website nav.

- Username: `admin`
- Password: `fish123`

Note: this is a front-end demo login for local/static usage and is not secure for production.

### 1) Update store map location

Open `script.js` and replace:

`STORE_MAP_EMBED_URL`

with your actual Google Maps embed URL.

### 2) Update fish inventory and prices

In `script.js`, edit the arrays:

- `fishProducts` for product cards
- `storeFishAvailability` for in-store list inside the modal

### 3) Update contact info

Replace phone, email, and address placeholders in:

- `index.html` footer and delivery section
- `index.html` store modal details
- WhatsApp link and phone link in `index.html`

### 4) Update delivery zones and times

In `index.html`, edit the delivery note text under the delivery section:

`Delivery area` and `Estimated delivery time`.

### 5) Replace images

In `script.js`, update each product `image` URL to your own image links.
You can also replace the hero image in `index.html`.

## Run Locally

This is a static website.

- Open `index.html` directly in your browser, or
- Use a simple local server (recommended) for best behavior with embeds.
