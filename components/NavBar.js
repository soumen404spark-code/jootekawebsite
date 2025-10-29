import { useState } from 'react';
import Link from 'next/link';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#">
          <span className="brand-mark" />
          <span>Jooteka Shoes</span>
        </a>
        <div className="menu">
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#new">New Arrivals</a>
          <a href="#sale">Sale</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-cta">
          <Link className="btn secondary" href="/signin">Sign in</Link>
          <a className="btn" href="#best">Shop now</a>
        </div>
        <button className="burger" aria-label="Toggle Menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div className={`container mobile-menu ${open ? 'open' : ''}`}>
        <a href="#men" onClick={() => setOpen(false)}>Men</a>
        <a href="#women" onClick={() => setOpen(false)}>Women</a>
        <a href="#new" onClick={() => setOpen(false)}>New Arrivals</a>
        <a href="#sale" onClick={() => setOpen(false)}>Sale</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </div>
    </nav>
  );
}


