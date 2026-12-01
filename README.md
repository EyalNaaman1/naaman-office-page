# Naaman Law Office: Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?logo=github)

🌐 **Live site: [naaman-law.co.il](https://naaman-law.co.il)**

A production website for a law and notary office in Haifa, Israel, built from scratch with no frameworks and deployed to a custom domain. The site is in Hebrew, laid out right-to-left, works on any screen size, and was built with accessibility, SEO and Israeli legal advertising rules in mind.

---

## Features

- **Fully RTL Hebrew layout** (`lang="he" dir="rtl"`) that adapts to mobile, tablet and desktop.
- **Practice-area pages as native `<dialog>` modals**: five service areas, each with keyboard support and Escape/backdrop closing.
- **Contact form** with live field validation and error states, sending email through **EmailJS** (no backend needed).
- **Navigation:** a sticky header that highlights the current section as you scroll, plus a mobile menu that closes on outside click or Escape.
- **Cookie consent banner** that remembers the visitor's choice.
- **Legal pages:** accessibility statement, privacy policy, terms of use, cookie policy and a custom 404 page.

## Accessibility

- Skip-to-content link, semantic sections and ARIA labels.
- Visible focus handling and full keyboard navigation, including the modals and mobile menu.
- Respects `prefers-reduced-motion`.
- Gold text shades picked to keep enough contrast on light backgrounds.

## Performance and SEO

- Images in **WebP**, with separate hero images for mobile and desktop.
- Scroll handling throttled with `requestAnimationFrame` and passive listeners.
- **Structured data (JSON-LD)** using `LegalService` / `Notary` schema for search engines.
- Meta description, social share image, `sitemap.xml` and `robots.txt`.

## Design system

Documented in [`DESIGN.md`](DESIGN.md):

| | |
|---|---|
| **Colors** | Navy `#0F1B2D`, ivory `#F7F4ED`, gold `#C9A24B` |
| **Fonts** | Frank Ruhl Libre (headings), Assistant (body) |
| **Components** | Rounded cards with a gold top rule, pill buttons, icons in navy circles |
| **Motion** | One hero entrance and slight lift on hover, turned off when reduced motion is set |

The content follows the Israel Bar Association's advertising rules (no fees, no self-praise, no promises). All photos are public-domain and credited in [`assets/img/CREDITS.md`](assets/img/CREDITS.md).

## Tech stack

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS (custom properties, media queries) |
| Scripts | Vanilla JavaScript, no dependencies |
| Email | EmailJS |
| Hosting | GitHub Pages with a custom domain (`CNAME`) |

## Project structure

```
index.html               Main one-page site
main.js / nav.js         Interactions, form, navigation
style.css                All styles
DESIGN.md                Design rules
*-policy.html, terms-of-use.html, accessibility.html, 404.html
assets/                  WebP images, share image, photo credits
sitemap.xml, robots.txt, CNAME
```

## Running locally

No build step is needed:

```bash
git clone https://github.com/EyalNaaman1/naaman-office-page.git
cd naaman-office-page
python3 -m http.server 8000   # then open http://localhost:8000
```

---

**Built by Eyal Naaman**
