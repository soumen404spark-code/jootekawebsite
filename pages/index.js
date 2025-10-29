import Head from 'next/head';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 'p1',
    name: 'AeroFlex Runner',
    price: 119,
    oldPrice: 149,
    image: 'https://images.unsplash.com/photo-1528701800489-20be3c2ea4c4?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'p2',
    name: 'Urban Pace Sneaker',
    price: 98,
    oldPrice: 129,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'p3',
    name: 'CloudStep Lite',
    price: 89,
    oldPrice: 109,
    image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'p4',
    name: 'TrailGrip Pro',
    price: 129,
    oldPrice: 159,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop'
  }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Jooteka Shoes — Performance Sneakers for Men & Women</title>
        <meta name="description" content="Comfort-first sneakers engineered for everyday performance and style. Shop men and women collections." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content="Jooteka Shoes" />
        <meta property="og:description" content="Comfort-first sneakers engineered for everyday performance and style." />
      </Head>
      <NavBar />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-card">
              <div className="badge hero-kicker"><span className="dot" /> New: CloudStep Collection</div>
              <h1>Run lighter. Go further. Look sharper.</h1>
              <p>Discover sneakers that blend featherweight comfort, responsive cushioning and premium materials — built for all-day wear.</p>
              <div className="hero-cta">
                <a href="#new" className="btn">Shop new arrivals</a>
                <a href="#best" className="btn secondary">Best sellers</a>
              </div>
              <div className="hero-stats">
                <div className="stat"><strong>50K+</strong><span>Happy customers</span></div>
                <div className="stat"><strong>4.8/5</strong><span>Avg. rating</span></div>
                <div className="stat"><strong>Free</strong><span>30-day returns</span></div>
              </div>
            </div>
            <div className="hero-media">
              <div className="shoe-visual" />
              <div className="shoe-overlay" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section">
          <div className="container features">
            <div className="feature">
              <div className="icon">🚚</div>
              <div>
                <h4>Free shipping</h4>
                <p>On orders over $80 in the US and $120 worldwide.</p>
              </div>
            </div>
            <div className="feature">
              <div className="icon">♻️</div>
              <div>
                <h4>Easy returns</h4>
                <p>30-day no-questions-asked returns and free exchanges.</p>
              </div>
            </div>
            <div className="feature">
              <div className="icon">🧵</div>
              <div>
                <h4>Premium build</h4>
                <p>Breathable knit uppers with responsive foam midsoles.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Men/Women categories */}
        <section className="section" id="men">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Men</h2>
                <p className="lead">Performance-forward styles for training and daily wear.</p>
              </div>
              <a className="btn secondary" href="#">View all</a>
            </div>
            <div className="grid cols-3">
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Trainers</span><span>Shop →</span></div>
              </a>
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Runners</span><span>Shop →</span></div>
              </a>
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Casual</span><span>Shop →</span></div>
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="women">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Women</h2>
                <p className="lead">Lightweight comfort with effortless, everyday style.</p>
              </div>
              <a className="btn secondary" href="#">View all</a>
            </div>
            <div className="grid cols-3">
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1545153996-8140b04b1bce?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Lifestyle</span><span>Shop →</span></div>
              </a>
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Training</span><span>Shop →</span></div>
              </a>
              <a className="category" href="#">
                <div className="thumb" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1520974749543-6ce10f6a98c5?q=80&w=1600&auto=format&fit=crop)` }} />
                <div className="meta"><span>Running</span><span>Shop →</span></div>
              </a>
            </div>
          </div>
        </section>

        {/* Best sellers */}
        <section className="section" id="best">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Best sellers</h2>
                <p className="lead">Our community-favorite performers, ready to go the distance.</p>
              </div>
              <a className="btn secondary" href="#">Shop collection</a>
            </div>
            <div className="grid cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>What customers say</h2>
              <span />
            </div>
            <div className="testimonials">
              <div className="testimonial">
                <p>These are the most comfortable shoes I own. Zero break-in and the cushioning is unreal.</p>
                <div className="by">— Alex P.</div>
              </div>
              <div className="testimonial">
                <p>Ran my first 10K in the CloudStep Lites. Stable, light, and stylish. Big fan.</p>
                <div className="by">— Priya R.</div>
              </div>
              <div className="testimonial">
                <p>Love the looks and the quality. Great everyday sneaker that goes with everything.</p>
                <div className="by">— Marco D.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="section">
          <div className="container newsletter">
            <div>
              <h3 style={{ marginTop: 0, marginBottom: 8 }}>Get 10% off your first order</h3>
              <p className="subtle" style={{ margin: 0 }}>Join our newsletter for early access to drops and exclusive deals.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="you@example.com" required />
              <button className="btn" type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}


