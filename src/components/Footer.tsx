import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Link className="logo" href="/">
            <span>AURA</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 0 L20 10 L10 20 L0 10 Z" />
            </svg>
            <span>DAZZLE</span>
          </Link>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-1.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.3V12h2.3V9.7c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2H14c-1.1 0-1.4.7-1.4 1.4V12h2.4l-.4 2.9h-2v7A10 10 0 0 0 22 12z" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">
              <svg viewBox="0 0 24 24">
                <path d="M22.5 7.5a3 3 0 0 0-2.1-2.1C18.6 5 12 5 12 5s-6.6 0-8.4.4a3 3 0 0 0-2.1 2.1C1 9.3 1 12 1 12s0 2.7.5 4.5a3 3 0 0 0 2.1 2.1C5.4 19 12 19 12 19s6.6 0 8.4-.4a3 3 0 0 0 2.1-2.1C23 14.7 23 12 23 12s0-2.7-.5-4.5zM10 15.5v-7l6 3.5-6 3.5z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-grid">
          <div>
            <div className="footer-title">Quick Links</div>
            <Link className="footer-link" href="/">Home</Link>
            <Link className="footer-link" href="/about">About</Link>
            <Link className="footer-link" href="/facilities">Facilities</Link>
            <Link className="footer-link" href="/plans">Plans</Link>
            <Link className="footer-link" href="/trainers">Trainers</Link>
            <Link className="footer-link" href="/contact">Contact</Link>
          </div>
          <div>
            <div className="footer-title">Hours</div>
            <div className="footer-text">Mon-Sat 5AM-11:30PM</div>
            <div className="footer-text">Sunday Closed</div>
          </div>
          <div>
            <div className="footer-title">Contact</div>
            <div className="footer-text">+91 76975 67111</div>
            <div className="footer-text">Anand Nagar, Adhartal</div>
            <div className="footer-text">Jabalpur MP 482004</div>
          </div>
          <div>
            <div className="footer-title">Tagline</div>
            <div className="footer-tagline">FORGE YOUR LEGEND</div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2025 Aura Dazzle Fitness. All rights reserved.</div>
          <div>Jabalpur's #1 Rated Gym</div>
        </div>
      </div>
    </footer>
  );
}
