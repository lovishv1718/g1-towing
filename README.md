# G1 Towing & Transportation Ltd. — Website

A static 4-page website: plain HTML, CSS and JS. There is no build step and nothing to install.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: hero, services grid, why G1, process, service-area map, FAQ, call to action |
| `services.html` | Services: 7 detailed services, roadside assistance, capability table |
| `about.html` | About: story, promise, values, who we serve |
| `contact.html` | Contact: click-to-call, email, hours, quote form, map |

## Assets
- `assets/css/style.css`: the whole design system (colours and fonts are set at the top in `:root`)
- `assets/js/main.js`: menu, scroll animations, counters, quote form
- `assets/img/logo-mark.svg`: shield logo icon (also the favicon)
- `assets/img/logo-light.png` / `logo-dark.png`: full logo for dark and light backgrounds (for social media, print, vehicle decals)
- `assets/img/logo.svg`: full logo as a vector
- `assets/img/*.jpg`: photos from Unsplash (free for commercial use, no attribution required). Sources are listed in `assets/img/CREDITS.txt`.

## How to deploy
Upload the whole folder to any static host, such as Netlify (drag and drop), Vercel, GitHub Pages or cPanel hosting. `index.html` is the home page.

## Quote form
The site has no server, so the contact form opens the visitor's email app with a message already filled in and addressed to G1towing3636@gmail.com. To have form submissions arrive without the visitor's email app, make a free form endpoint (for example at Formspree or with Netlify Forms) and give the `<form id="quote-form">` in `contact.html` that endpoint as its `action`.

## Check with the client before launch
The client supplied only the company name, phone and email. The following content is typical for the towing industry and should be confirmed:
- 24/7 availability, and every service listed (heavy-duty, equipment hauling, scrap removal, province-wide transport)
- The service-area towns
- The FAQ answers, especially the one about insurance and ICBC claims
- Street address and business hours. Only "Prince George, BC" is shown at the moment.

Things to add if the client has them: real photos of their own trucks, Google reviews, social media links, and a WorkSafeBC or insurance badge.
