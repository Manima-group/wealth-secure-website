# Wealth Secure website

Website for Kassa Venkatesham, Life Insurance and Wealth & Risk Management Professional.
Plain HTML, CSS and JavaScript. There is no build step.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | Page content |
| `assets/css/style.css` | Styles; colours are at the top in `:root` |
| `assets/js/main.js` | Calculator, contact form, animations |
| `assets/js/guide-image.js` | The parachuting character as base64 (from `assets/images/guide.webp`) |
| `assets/images/` | Photo, family, parachute, basket |
| `assets/fonts/` | Anek Latin (SIL Open Font License) |

## Common changes

- **Email or IRDAI licence:** edit `SITE` at the top of `main.js`. The licence shows in the footer once filled in. The email also appears in the contact section of `index.html`.
- **Character's lines:** edit the `data-say` text on each `<section>`.
- **New character image:** replace `guide.webp`, then regenerate `guide-image.js`.

The contact form opens the visitor's email app. It does not send or store data on a server.

## Before going live

- [ ] Confirm commercial rights for the character and family artwork
- [ ] Client approves all insurance wording
- [ ] Add phone or WhatsApp number and IRDAI licence number
