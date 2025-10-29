import Head from 'next/head';
import Link from 'next/link';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function SignIn() {
  return (
    <>
      <Head>
        <title>Sign in — Jooteka Shoes</title>
        <meta name="description" content="Sign in to your Jooteka account." />
      </Head>
      <NavBar />
      <main>
        <section className="auth">
          <div className="container">
            <div className="auth-card">
              <div className="auth-header">
                <span className="brand-mark" />
                <h1>Welcome back</h1>
                <p className="subtle" style={{ margin: 0 }}>Sign in to continue shopping.</p>
              </div>
              <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input className="input" id="email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="field">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label htmlFor="password">Password</label>
                    <Link className="subtle" href="#">Forgot password?</Link>
                  </div>
                  <input className="input" id="password" type="password" placeholder="••••••••" required />
                </div>
                <button className="btn" type="submit" style={{ width: '100%' }}>Sign in</button>
              </form>
              <p className="subtle" style={{ textAlign: 'center', marginTop: 12 }}>
                New here? <Link href="#">Create an account</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}


