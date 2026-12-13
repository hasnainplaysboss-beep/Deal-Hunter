"use client";

import { useState } from "react";

const marketplaces = [
  { name: "Facebook Marketplace", plan: "Basic + Premium", mark: "f", className: "facebook" },
  { name: "Vinted", plan: "Premium", mark: "V", className: "vinted" },
  { name: "eBay", plan: "Premium", mark: "e", className: "ebay" },
  { name: "Depop", plan: "Premium", mark: "D", className: "depop" },
  { name: "More marketplaces", plan: "Premium", mark: "+", className: "more" }
];

export default function Home() {
  const [query, setQuery] = useState("Nike Tech Fleece");
  const [postcode, setPostcode] = useState("");
  const [maxPrice, setMaxPrice] = useState("50");
  const [condition, setCondition] = useState("Any condition");
  const [delivery, setDelivery] = useState(true);
  const [notice, setNotice] = useState("");

  function handleSearch() {
    if (!query.trim()) {
      setNotice("Enter a product to start your search.");
      return;
    }
    setNotice("Your search is ready. Connect authorised marketplace data sources to show live listings.");
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-icon">⌕</span> DealHunter<span>AI</span></a>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#marketplaces">Marketplaces</a>
          <a href="#pricing">Pricing</a>
        </div>
        <a className="nav-cta" href="#pricing">View plans <span>↗</span></a>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="live-dot" /> THE SMARTER WAY TO SHOP SECOND-HAND</div>
        <h1>Find it cheaper.<br /><em>Buy it smarter.</em></h1>
        <p className="hero-copy">One search. Multiple marketplaces. Let DealHunter AI help you spot the best-value finds without the endless scrolling.</p>

        <div className="search-panel">
          <div className="search-top">
            <div>
              <label htmlFor="product">WHAT ARE YOU LOOKING FOR?</label>
              <input id="product" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try: Nike Tech Fleece, iPhone 14..." />
            </div>
            <button className="search-button" onClick={handleSearch}>Find deals <span>→</span></button>
          </div>
          <div className="search-filters">
            <div className="filter">
              <label htmlFor="postcode">LOCATION / POSTCODE</label>
              <input id="postcode" value={postcode} onChange={e => setPostcode(e.target.value)} placeholder="United Kingdom" />
            </div>
            <div className="filter">
              <label htmlFor="price">MAXIMUM PRICE (£)</label>
              <input id="price" type="number" min="0" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
            </div>
            <div className="filter">
              <label htmlFor="condition">CONDITION</label>
              <select id="condition" value={condition} onChange={e => setCondition(e.target.value)}>
                <option>Any condition</option><option>Brand new</option><option>Like new</option><option>Good</option><option>Fair</option>
              </select>
            </div>
          </div>
          <label className="delivery-toggle"><input type="checkbox" checked={delivery} onChange={e => setDelivery(e.target.checked)} /> Include delivery costs where available</label>
          {notice && <p className="notice" role="status">{notice}</p>}
          <div className="search-foot"><span>✦ Smart price comparison</span><span>Cheapest-first results <b>↗</b></span></div>
        </div>
        <div className="trust-row"><span>BUILT FOR BETTER FINDS</span><span>Less scrolling</span><i>·</i><span>More comparing</span><i>·</i><span>Smarter spending</span></div>
      </section>

      <section className="market-section" id="marketplaces">
        <div className="wrap">
          <div className="section-kicker">ONE SEARCH, MORE PLACES</div>
          <div className="section-heading-row">
            <h2>Search across the<br /><em>places you already shop.</em></h2>
            <p>Choose the plan that matches how wide you want your search to go.</p>
          </div>
          <div className="market-grid">
            {marketplaces.map(m => <div className="market-card" key={m.name}>
              <div className={`market-mark ${m.className}`}>{m.mark}</div>
              <div><strong>{m.name}</strong><small>{m.plan}</small></div>
              <span className="market-arrow">↗</span>
            </div>)}
          </div>
        </div>
      </section>

      <section className="how-section wrap" id="how">
        <div className="section-kicker">HOW DEALHUNTER WORKS</div>
        <h2>Good deals shouldn't<br /><em>take all day to find.</em></h2>
        <div className="steps">
          <article><span>01</span><div className="step-icon">⌕</div><h3>Tell us what you want</h3><p>Search for a product and set your budget, condition and location.</p></article>
          <article><span>02</span><div className="step-icon">⇄</div><h3>Compare the options</h3><p>Check matching listings across the marketplaces included in your plan.</p></article>
          <article><span>03</span><div className="step-icon">↗</div><h3>Choose your best deal</h3><p>Compare prices, account for delivery where available, then visit the seller's listing.</p></article>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="wrap">
          <div className="section-kicker">SIMPLE, STRAIGHTFORWARD PRICING</div>
          <h2>Start free. Go further<br /><em>with Premium.</em></h2>
          <p className="pricing-intro">Try DealHunter with Facebook Marketplace, or unlock a wider search with Premium.</p>
          <div className="pricing-grid">
            <article className="price-card">
              <div className="plan-label">THE STARTER</div>
              <h3>Basic</h3>
              <p className="plan-desc">A simple way to start hunting for better prices.</p>
              <div className="price">£0<span> / forever</span></div>
              <a className="plan-button basic-button" href="#search" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>Get started free <span>→</span></a>
              <div className="feature-title">WHAT'S INCLUDED</div>
              <ul>
                <li><b>✓</b> Search Facebook Marketplace</li>
                <li><b>✓</b> Product and price filters</li>
                <li><b>✓</b> Compare matching listings</li>
                <li><b>✓</b> Cheapest-first sorting</li>
                <li className="muted"><b>—</b> Vinted, eBay and Depop</li>
                <li className="muted"><b>—</b> Additional marketplaces</li>
              </ul>
            </article>
            <article className="price-card premium-card">
              <div className="popular-tag">MOST POPULAR</div>
              <div className="plan-label">THE FULL HUNT</div>
              <h3>Premium</h3>
              <p className="plan-desc">For deal hunters who want to search further.</p>
              <div className="price">£19.99<span> / month</span></div>
              <a className="plan-button premium-button" href="mailto:hello@dealhunter.ai?subject=DealHunter%20AI%20Premium">Choose Premium <span>→</span></a>
              <div className="feature-title">EVERYTHING IN BASIC, PLUS</div>
              <ul>
                <li><b>✓</b> Search Vinted</li>
                <li><b>✓</b> Search eBay</li>
                <li><b>✓</b> Search Depop</li>
                <li><b>✓</b> More marketplaces as added</li>
                <li><b>✓</b> Wider deal discovery</li>
                <li><b>✓</b> One place to compare results</li>
              </ul>
            </article>
          </div>
          <p className="pricing-note">Premium is shown at £19.99 per month. Payments and live marketplace searches are not enabled in this starter build.</p>
        </div>
      </section>

      <footer className="footer wrap">
        <a className="brand" href="#"><span className="brand-icon">⌕</span> DealHunter<span>AI</span></a>
        <p>Find the deal. Keep the difference.</p>
        <small>© {new Date().getFullYear()} DealHunter AI. Marketplace names belong to their respective owners.</small>
      </footer>
    </main>
  );
}
