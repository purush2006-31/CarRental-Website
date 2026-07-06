# DriveNest - Premium Car Rental Website

DriveNest is a premium, modern, responsive, and interactive Car Rental web application built using semantic HTML5, Vanilla CSS, and modular ES6+ JavaScript. It simulates real-world reservation flows with live pricing calculations, dynamic catalog filtering, vehicle comparison lists, interactive FAQs, and persistence across sessions using Local Storage.

---

## 🚗 Core Features

1. **Light / Dark Mode Theme**: Switch themes dynamically. Preferences are persisted in the user's browser using `localStorage`.
2. **Preloader & Scroll Animations**: Glassmorphism load screen and slide-up/zoom-in entry transitions using custom Intersection Observer triggers.
3. **Advanced Fleet Search & Filters**: Live searching by name or brand. Multi-select checkboxes filter cars by category (SUV, Sedan, Hatchback, Luxury, Sports, Electric), fuel type, transmission, seating capacity, ratings, and active availability status.
4. **Interactive Car Gallery & Specs Modal**: Quick View details modal featuring:
   - Dynamic thumbnail gallery navigation (Next/Prev controls).
   - Image zoom-on-hover effect.
   - Comprehensive specifications list and features tags.
5. **Floating Comparison Panel**: Add up to 2 vehicles to a comparison list. Triggers a floating comparison drawer to open a side-by-side technical specification grid modal.
6. **Real-time Price Calculator**: Live reservation page computing:
   - Days difference based on date picker rules.
   - Base subtotal calculation.
   - Additional request addon fees (GPS, Car seats, Premium insurance).
   - Dynamic tax (10%).
   - Promo coupon discounts (Weekend, Student, Long-Term, Corporate codes).
   - Grand total updates instantly when dates or optional coverage features change.
7. **Date Validation Constraints**: Prevents booking past dates, returning a car before picking it up, or registering zero-day rentals.
8. **Draft Syncing**: Syncs form states into `localStorage` so that draft bookings are restored if the page reloads.
9. **FAQ Accordion**: Modern, smooth collapsing list answering common support policies.
10. **Toast Notifications**: Slide-in confirmations for booking completion, favorited status, theme changes, or promo codes applied.

---

## 📁 Directory Structure

```text
Car-Rental-Website/
│
├── index.html          # Homepage
├── style.css           # Global stylesheet & design token system
├── script.js          # Unified interactive logic and fleet DB
├── README.md           # Project documentation
│
├── assets/
│   ├── images/
│   │   ├── cars/       # Fleet images (SUV, Sedan, Sports, compact, hatch)
│   │   └── banners/    # Landing page banners
│   ├── videos/
│   └── fonts/
│
└── pages/
    ├── cars.html       # Vehicle catalog browser
    ├── booking.html    # Checkout calculator & form
    ├── offers.html     # Active promotional deals
    ├── about.html      # Mission and milestones
    ├── faq.html        # Interactive help desk
    └── contact.html    # Office locator map & support form
```

---

## 🛠️ Technology Stack & Skills Covered

- **Markup**: HTML5 Semantic Architecture (tags like `nav`, `aside`, `section`, `main`, `footer`).
- **Styling**: Vanilla CSS3, Grid Layouts, Flexbox alignments, Glassmorphic panels, Theme CSS custom properties, Keyframes, Media Queries (Mobile/Tablet/Desktop responsive optimization).
- **Behavior**: ES6+ JavaScript, DOM Selection/Mutation, Event Listeners, Clipboard Copy API, Date Calculations, Custom Toast injects, Intersection Observer, and Local Storage synchronization.

---

## 🚀 Setup & Launch Instructions

To launch the project locally:

1. **Option A (Direct File)**: Double-click or open `index.html` in any web browser.
2. **Option B (Local Web Server)**: Spin up a lightweight server for the directory. For example, using Python:
   ```bash
   python -m http.server 8000
   ```
   Or Node.js:
   ```bash
   npx http-server -p 8000
   ```
   Then navigate to `http://localhost:8000` in your browser.
