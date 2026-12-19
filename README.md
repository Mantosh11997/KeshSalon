# Kesh Studio: unisex salon website

A light, responsive one-page portfolio site in plain HTML, CSS and JavaScript. There is no build step: open `index.html` in a browser, or upload the folder to any static host.

## Make it yours

| To change | Edit |
| --- | --- |
| Phone, address, email, hours, closed day | `SALON` in `js/data.js` |
| Services, prices, times, packages | `SERVICES` and `PACKAGES` in `js/data.js` |
| Portfolio looks, team, reviews, FAQ | `LOOKS`, `TEAM`, `REVIEWS`, `FAQS` in `js/data.js` |
| Colours | the variables at the top of `css/style.css` |
| Salon name, headings, opening-hours text | `index.html` |
| Photos | `images/` (sources in `images/CREDITS.md`) |

If you change the closed day or opening hours, also update the matching text in `index.html` and the "Closed on Tuesdays" message in `js/app.js`.

## Bookings

The form checks the details and prepares a booking request, but it does not send anything yet. Set `SALON.whatsapp` in `js/data.js` to your number with country code (digits only) to add a "Send on WhatsApp" button. To receive bookings by email or save them, connect the form to a backend or form service.

## Before going live

The salon, people, prices and reviews are sample content. The team portraits are stock photos of models. Replace them all, and remove the demo notes in the reviews section and footer.
