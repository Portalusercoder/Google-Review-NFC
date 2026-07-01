/**
 * Business configuration — edit this file for each client,
 * or override via URL parameters (see README).
 */
window.REVIEW_CONFIG = {
  businessName: "Matcha Way",
  heroImage: "assets/matcha-way-storefront.png",
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",
  instagramUrl: "https://instagram.com/matchaway",
  instagramHandle: "@matchaway",

  // Opening splash (brand logo → liquid reveal)
  splash: {
    enabled: true,
    logo: "assets/matcha-way-logo.png",
    brandName: "",
    brandColor: "#fde0e9",
    duration: 3200,
  },

  // Theme colors (Matcha Way palette)
  theme: {
    headerBg: "#fde0e9",
    accent: "#1b7339",
    accentHover: "#155c2e",
    buttonBg: "#adc2a9",
    buttonHover: "#9bb397",
    starActive: "#f5b731",
    starInactive: "#d4d4d4",
    infoCardBg: "#ffffff",
  },

  // Stars at or above this threshold redirect to Google Reviews
  googleRedirectThreshold: 4,
};
