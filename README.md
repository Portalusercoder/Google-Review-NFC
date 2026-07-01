# Google Review NFC / QR Landing Page

A cute, mobile-first review page for businesses. Customers scan an NFC tag or QR code on a PVC stand and land here to rate their experience. Happy customers (4–5 stars) are sent to Google Reviews; lower ratings stay on a private thank-you screen.

## Preview locally

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Open [http://localhost:8080](http://localhost:8080).

## Opening animation

On load, the page shows your brand logo on a pink splash screen, then **liquidly drains** upward into the review form. Configure in `config.js`:

```js
splash: {
  enabled: true,
  logo: "assets/matchaway-logo.png",
  brandName: "Matchaway",
  brandColor: "#f9d9e8",
  duration: 3200,
},
```

Set `enabled: false` to skip the animation. Respects `prefers-reduced-motion`.

## Configure a business

Edit `config.js`:

```js
window.REVIEW_CONFIG = {
  businessName: "Sunny Side Café",
  heroImage: "assets/cafe-hero.svg",   // or a URL to a real photo
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",
  googleRedirectThreshold: 4,          // 4+ stars → Google
  theme: {
    headerBg: "#f8e8e4",
    accent: "#c0392b",
    starActive: "#f5b731",
    starInactive: "#d4d4d4",
    infoCardBg: "#f3f3f3",
  },
};
```

### Get your Google Review URL

1. Find your business on [Google Maps](https://maps.google.com).
2. Click **Share** → copy the link, or use the Place ID in:
   `https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID`
3. Paste it into `googleReviewUrl`.

### URL parameters (one link per stand)

You can override config without editing files — useful when each NFC/QR encodes a unique URL:

```
https://yoursite.com/?name=Beach%20Club%20Hotel&google=PLACE_ID_URL&image=https://example.com/photo.jpg
```

| Param        | Description                          |
|-------------|--------------------------------------|
| `name`      | Business name                        |
| `google`    | Google review URL                    |
| `image`     | Hero image URL                       |
| `threshold` | Min stars for Google redirect (default 4) |

## Deploy

Static files only — host on any of:

- [Netlify](https://netlify.com) — drag & drop the folder
- [Vercel](https://vercel.com)
- [GitHub Pages](https://pages.github.com)
- Any web server / CDN

Point your NFC tag or QR code to the deployed URL.

## How it works

1. Customer scans NFC / QR → opens this page on their phone.
2. They pick a star rating and optionally leave a comment.
3. **4–5 stars** → thank-you message, then redirect to Google Reviews.
4. **1–3 stars** → private thank-you (feedback logged to console; hook up your own backend if needed).

## Customization tips

- Replace `assets/cafe-hero.svg` with a real café photo (JPG/PNG).
- Tweak `theme` colors to match the business brand.
- The design uses [Nunito](https://fonts.google.com/specimen/Nunito) for a soft, friendly look.
