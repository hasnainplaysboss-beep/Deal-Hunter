# DealHunter AI

A mobile-friendly Next.js starter website for DealHunter AI.

## Included
- Product search interface with location, maximum price, condition and delivery toggle.
- Marketplace overview.
- Pricing section:
  - **Basic — Free:** Facebook Marketplace only.
  - **Premium — £19.99/month:** Vinted, eBay, Depop and additional marketplaces as they become available.
- Responsive dark UI.

## Run locally
1. Install Node.js (18.18+ recommended).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Important: live marketplace data and payments
This ZIP is a front-end starter, not a connected marketplace search engine. The search button currently validates the query and displays a setup message. It does not yet fetch real listings.

Before launch, implement authorised integrations for each marketplace. Availability and permitted use differ by platform; do not assume a public search API or scrape listings in ways that violate platform terms. Facebook Marketplace, Vinted and Depop access may require approved partner/business access or another permitted integration. eBay offers developer APIs subject to its terms.

The Premium button is a contact placeholder. To charge £19.99/month, connect a payment provider (for example Stripe), create a recurring subscription product, and enforce plan access on the server. Do not rely on hiding UI elements alone to protect paid features.

Update this README as integrations and subscription billing are implemented.
