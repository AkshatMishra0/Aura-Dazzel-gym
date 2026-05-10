"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  return (
    <>
      <nav
        className="navbar"
        style={{
          backgroundColor: scrolled ? "rgba(8, 8, 8, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
      >
        <div className="nav-container">
          <Link href="/" className="logo">
            AURA
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{ margin: "0 4px" }}
            >
              <polygon points="8,0 16,6 12,16 4,16 0,6" fill="currentColor" />
            </svg>
            DAZZLE
          </Link>

          <div
            className={`nav-menu ${mobileOpen ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/facilities">Facilities</Link>
            <Link href="/plans">Plans</Link>
            <Link href="/trainers">Trainers</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: "Bebas Neue", sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold, #d4a017);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 4px;
          letter-spacing: 2px;
        }

        .nav-menu {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-menu a {
          color: var(--text, #f7f4ef);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-menu a:hover {
          color: var(--gold, #d4a017);
        }

        .nav-menu a::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gold, #d4a017);
          transition: width 0.3s ease;
        }

        .nav-menu a:hover::after {
          width: 100%;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          background: none;
          border: none;
          cursor: pointer;
          gap: 5px;
          padding: 0;
        }

        .hamburger span {
          width: 25px;
          height: 3px;
          background: var(--gold, #d4a017);
          transition: all 0.3s ease;
        }

        @media (max-width: 768px) {
          .hamburger {
            display: flex;
          }

          .nav-menu {
            position: fixed;
            top: 60px;
            left: 0;
            right: 0;
            background: rgba(8, 8, 8, 0.98);
            flex-direction: column;
            gap: 1rem;
            padding: 2rem;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
          }

          .nav-menu.active {
            max-height: 300px;
          }

          .nav-menu a {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </>
  );
}
