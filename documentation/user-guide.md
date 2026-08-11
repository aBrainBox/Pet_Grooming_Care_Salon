# Paw & Care — User & Customization Guide

Welcome to the Paw & Care Web Application Template documentation. This guide explains how to customize brand colors, modify services, update pricing, integrate third-party APIs (Stripe, Formspree, Google Maps), and deploy the site.

---

## 🎨 Customizing Brand Colors & Fonts

All visual tokens are centralized in `assets/css/style.css` under the `:root` pseudo-class.

To change the primary brand color (e.g. to a warm amber or sage green), update:
```css
:root {
  --color-primary: #C86D51;        /* Terracotta Copper */
  --color-primary-hover: #B05B41;  /* Hover state */
  --color-secondary: #1F2B26;      /* Forest Charcoal */
  --color-accent: #FAF5EF;         /* Warm Off-White Cream */
}
```

---

## 📅 Integrating Booking System with External APIs

The template currently stores appointments in browser `localStorage` (`paw_appointments` key). To link to a backend (such as Node.js/Express, Firebase, or Supabase), update `assets/js/booking.js`:

```javascript
function confirmBooking(state) {
  fetch('/api/v1/appointments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state)
  })
  .then(res => res.json())
  .then(data => {
    window.location.href = 'dashboard.html';
  });
}
```

---

## 🗺️ Google Maps Integration

To activate live Google Maps on `contact.html`, replace the map placeholder `div` with an iframe:
```html
<iframe 
  src="https://www.google.com/maps/embed?pb=..." 
  width="100%" 
  height="220" 
  style="border:0; border-radius: 16px;" 
  allowfullscreen="" 
  loading="lazy">
</iframe>
```
