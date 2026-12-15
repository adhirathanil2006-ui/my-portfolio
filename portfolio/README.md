# Adhirath C. Anil — Personal Portfolio Website

A modern, responsive personal developer portfolio built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Designed with a dark-first aesthetic, subtle glassmorphism, electric blue & purple accents, and full keyboard/screen-reader accessibility.

## Project Structure

```text
portfolio/
│
├── index.html          # Semantic HTML5 markup for all sections
├── css/
│   └── style.css       # Dark/light theme variables, responsive Grid/Flexbox, animations
├── js/
│   └── script.js       # Typing animation, scroll reveal, active nav, theme toggle, mailto form
├── assets/
│   ├── images/         # Profile and project placeholder SVGs (replace with your own)
│   └── icons/          # SVG favicon
└── README.md           # Documentation and customization guide
```

## Features

- **100% Static**: No frameworks, no build step, no backend or database required.
- **Dark & Light Theme**: Dark theme by default with a persistent light/dark toggle (`localStorage`).
- **Interactive Vanilla JS**:
  - Typing effect for professional titles (`IT Student`, `Frontend Developer`, `Tech Enthusiast`).
  - Smooth scrolling and active section highlighting in the sticky navbar.
  - Accessible mobile hamburger menu with Escape-key and outside-click support.
  - Scroll reveal animations (`IntersectionObserver`) respecting `prefers-reduced-motion`.
  - Back-to-top button and one-click email copy.
  - Static `mailto:` contact form workflow.

## How to Customize

Open `index.html` and search for `EDITABLE` comments:

1. **Profile Photo**: Replace `assets/images/profile-placeholder.svg` with your photo (e.g., `assets/images/profile.jpg`) and update the `<img>` `src` in `#home`.
2. **Skills**: Add or remove `<li class="skill-item">` entries inside `#skills`.
3. **Projects**: Replace the 3 sample project cards in `#projects` with your real project titles, descriptions, screenshots, GitHub links, and Live Demo URLs.
4. **Education & Certifications**: Update the academic years in `#education` and add your certificate links/dates in `#certifications`.
5. **Contact Details**: Replace `adhirath.anil@example.com`, the LinkedIn URL, and the GitHub URL in `#contact`. Updating `#display-email` automatically updates the contact form recipient.

### Optional: Connecting a Static Form Service Later

Currently, the contact form opens the visitor's default email client via `mailto:`. If you prefer direct in-page submissions without an email client, you can connect a static form provider such as **Formspree** or **Web3Forms** by adding their endpoint `action` and `method="POST"` to `#contact-form` and removing the `mailto:` submit handler in `js/script.js`.

## Running Locally

You can open `portfolio/index.html` directly in any browser, or serve it with any static file server:

```bash
python -m http.server 8000 --directory portfolio
```

Then visit `http://localhost:8000`.
