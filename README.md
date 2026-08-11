# Paw & Care — World-Class Pet Grooming & Care Salon Website Template

Paw & Care is a million-dollar minimalist, editorial-grade static web application for luxury pet grooming studios, pet spas, and veterinary care centers.

---

## 🌟 Key Features

- **Editorial Aesthetic & Micro-Interactions**: Warm terracotta (`#C86D51`), deep evergreen charcoal (`#1F2B26`), and soft cream (`#FAF5EF`) palette with `Fraunces` + `Plus Jakarta Sans` typography.
- **7-Step Interactive Booking Engine (`booking.html`)**: Multi-step wizard with live price calculation, pet type selection, add-on spa pickers, groomer selection, time slot picker, and auto-syncing to `localStorage`.
- **Customer Dashboard (`dashboard.html`)**: Real-time stats, pet profile manager with modal creator, appointment manager with Confirmed/Pending/Completed/Cancelled tabs, grooming history timeline with groomer notes, and printable invoice viewer modal.
- **Interactive Before & After Split Slider**: Touch and mouse draggable image comparison component.
- **Light & Dark Theme Switcher**: Auto system preference detection (`prefers-color-scheme`) + persistent toggle.
- **Full RTL Compatibility**: Right-to-Left layout switching (`assets/css/rtl.css`) for Arabic and Hebrew script support.
- **WCAG 2.1 AA Compliant**: Accessible color contrast, keyboard focus indicators, ARIA labels, and reduced-motion support.

---

## 📂 Project Architecture

```text
Pet_Grooming_Care_Salon/
├── index.html               # Home Page
├── about.html               # Salon Story & Standards
├── services.html            # Grooming Directory
├── service-details.html     # Single Service Detail View
├── groomers.html            # Stylist Profiles
├── gallery.html             # Interactive Before/After Gallery
├── booking.html             # 7-Step Booking Wizard
├── contact.html             # Contact Form & Emergency Info
├── login.html               # Customer Login
├── register.html            # Registration
├── dashboard.html           # Customer Portal
├── 404.html                 # Custom 404 Error
├── coming-soon.html         # VIP Club Teaser
├── blog.html                # Pet Care Journal
├── blog-details.html        # Journal Article
├── assets/
│   ├── css/
│   │   ├── style.css        # Core Design System
│   │   ├── dark-mode.css    # Dark Mode Tokens
│   │   └── rtl.css          # Right-to-Left Layouts
│   ├── js/
│   │   ├── main.js          # Core UI & Interactivity
│   │   ├── booking.js       # Booking Wizard Logic
│   │   └── dashboard.js     # Dashboard State Manager
│   └── images/              # High-Res WebP / PNG Assets
├── pages/                   # Mirrored Directory Structure
├── documentation/
│   └── user-guide.md        # Customization Guide
└── README.md
```

---

## 🚀 How to Run Locally

1. Clone or extract the project folder.
2. Open `index.html` in any web browser, or launch a simple local development server (e.g. `npx serve` or Live Server extension).
3. Test theme switching (Moon/Sun icon), RTL layout switching (Globe icon), booking workflow, and customer dashboard!
