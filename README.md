# Queens of Change Foundation 👑✨

A responsive, multi-page web platform created for the **Queens of Change Foundation**, a women-led NGO dedicated to transforming the lives of underprivileged women and girls across India. The platform focuses on highlighting social welfare initiatives, education campaigns, menstrual health awareness, and community outreach program details.

## 🚀 Features

- **Multi-Page Architecture:** Includes fully designed sections for `Home`, `About Us`, `Our Work`, and `Impact` tracking.
- **Dynamic JavaScript Counters:** Animated stat counters on the Impact page that tick upwards from 0 to specified target numbers dynamically upon page load.
- **Toggleable Dark Mode:** Global single-click system allowing seamless light/dark mode changes across all subpages using localStorage-friendly state switching.
- **Fully Responsive Navigation:** Mobile-optimized collapsible navigation drawer featuring slick hamburger controls (`☰`) and close mechanics (`✖`) built for optimized smartphone screen widths.
- **Accessible Card Frameworks:** Flexbox and CSS Grid card styling that gracefully adapts content layouts from multi-column desktop states down into single-column responsive feeds.

## 🛠️ Built With

- **HTML5:** Used for semantic layout containers (`<header>`, `<nav>`, `<section>`, `<footer>`).
- **CSS3:** Custom styles utilizing Flexbox, gradients, custom-scrollbars, hover transition transforms, and precise media queries (`@media (max-width: 768px)`).
- **Vanilla JavaScript:** Powers interactive behaviors without requiring external heavyweight libraries.

## 📁 Project Structure

```text
├── index.html        # Landing page featuring hero slider section and foundational core missions
├── about.html        # Comprehensive description detailing NGO background, vision, and operational values
├── work.html         # Overview detailing operational domains: Education, Women Programs, and Drives
├── impact.html       # Analytics dashboard visualizing performance counters alongside real story cards
├── style.css         # Master styling file containing theme palettes, media queries, and layout components
├── script.js        # Logic engine handling navigation toggle states and metric counting increments
└── images/           # Resource directory containing custom icons, graphical assets, and photo layouts
