# Saans: Innovation Pitch Landing Page

Innovation & Entrepreneurship, Assignment 1 of 3.

**Saans** is a hyperlocal air-quality alert service for Lahore. Low-cost sensors on school rooftops and in corner shops create a street-level air-quality network, and families and schools get colour-coded alerts on WhatsApp.

- **Live link:** _add your GitHub Pages / Netlify URL here_
- **Demo video (2 min):** _add link here_

## The local problem
Lahore's winter smog is severe, but official monitors are few and far apart. Parents and schools have no trusted, street-level signal for deciding whether children should be outdoors.

## Brief checklist
| Requirement | Where on the page |
|---|---|
| Hero: name, one-line promise, CTA button | `#top` |
| Three How? Why? What? questions | `#why` |
| Idea / Implementation / Impact (3-I) with one measurable impact | `#three-i` (target: cut outdoor school hours on AQI > 200 days by 40% across 50 schools in 12 months) |
| Tabbed selector for the four innovation types, idea under one tab with reason | `#innovation` (placed under **Disruptive**) |
| Founder profile (entrepreneur / intrapreneur / manager, and why) | `#founder` (entrepreneur) |
| Diagram of how the business earns money | `#money` (inline SVG) |
| Validated waitlist form | `#waitlist` |
| HTML, CSS, JavaScript only, no backend | Yes |
| Works on phone and laptop | Responsive layout, mobile menu, tested at narrow widths |

## Tech
- **HTML5**, semantic sections, ARIA roles for tabs and form errors
- **CSS3**, custom properties, Grid and Flexbox, media queries
- **Vanilla JavaScript**, tabs (with arrow-key support), mobile menu, form validation
- **Inline SVG** for the revenue diagram
- **Inter** font from Google Fonts (the only external resource)

## Form validation rules
- Name: required, at least 2 characters, letters/spaces/`.'-` only
- Email: required, must match a standard email pattern
- WhatsApp number: optional, but if filled it must be a Pakistani mobile number (`0300-1234567`, `03001234567` or `+923001234567`)
- Role: required
- Consent checkbox: required
- Duplicate emails are rejected

With no backend, valid submissions are saved to the browser's `localStorage` (key `saansWaitlist`) only, to demonstrate the flow. Nothing is sent anywhere.

## Run locally
Open `index.html` in a browser, or in VS Code use the **Live Server** extension (right-click `index.html`, then *Open with Live Server*).

## Deploy (GitHub Pages)
1. Push the four files to a GitHub repository.
2. Repository **Settings > Pages**, set source to the `main` branch, root folder.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## File structure
```
index.html
style.css
script.js
README.md
```

## Author
Mohammad Hassam Makki, UMT Lahore
https://melodious-heliotrope-e19d68.netlify.app/
