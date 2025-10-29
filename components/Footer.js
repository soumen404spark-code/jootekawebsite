export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div>
          <div className="foot-brand">
            <span className="brand-mark" />
            <span>Jooteka Shoes</span>
          </div>
          <p className="subtle" style={{ marginTop: 10 }}>Comfort-first sneakers for men and women. Designed for everyday performance and style.</p>
          <p className="subtle" style={{ marginTop: 6 }}>
            © {new Date().getFullYear()} Jooteka. All rights reserved.
          </p>
        </div>
        <div>
          <div className="newsletter">
            <div>
              <h3 style={{ marginTop: 0, marginBottom: 6 }}>Stay in the loop</h3>
              <p className="subtle" style={{ margin: 0 }}>Sign up for drops, deals and news.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="you@example.com" required />
              <button className="btn" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}


