import { useState, useEffect } from 'react'
import { HiOutlineSearch, HiOutlineUser, HiOutlineShoppingBag } from 'react-icons/hi'
import logo from '../assets/images/logo.png'

const navLinks = ['Home', 'Collection', 'About Us', 'The Craft', 'Q/A', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [cartCount] = useState(2)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'box-shadow 0.3s',
        boxShadow: scrolled ? '0 2px 24px rgba(92,26,26,0.08)' : 'none',
      }}
    >
      {/* ── Announcement Bar ── */}
      <div
        style={{
          backgroundColor: 'var(--maroon)',
          color: 'var(--cream)',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          padding: '6px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span>🪷 Handloom</span>
          <span style={{ opacity: 0.4 }}>|</span>
          <span>🌿 Block Print</span>
          <span style={{ opacity: 0.4 }}>|</span>
          <span>🎨 Rooted in Machilipatnam</span>
        </div>
        <span>🎁 Free shipping on orders above ₹1999</span>
      </div>

      {/* ── Main Nav ── */}
      <nav
        style={{
          backgroundColor: scrolled ? 'rgba(245,240,232,0.97)' : 'var(--cream)',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          borderBottom: '1px solid rgba(92,26,26,0.1)',
          padding: '14px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'background 0.3s',
        }}
      >
        {/* Logo */}
        <a href="/">
          <img
            src={logo}
            alt="Prikari"
            style={{ height: 48, width: 'auto', objectFit: 'contain' }}
          />
        </a>

        {/* Nav Links */}
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map((link, i) => (
            <li key={link}>
              <a
                href="#"
                className="nav-link"
                style={
                  i === 0
                    ? {
                        color: 'var(--maroon)',
                        borderBottom: '1px solid var(--gold)',
                        paddingBottom: '2px',
                      }
                    : {}
                }
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: 'var(--maroon)' }}>
          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--maroon)', display: 'flex' }}
            aria-label="Search"
          >
            <HiOutlineSearch size={20} />
          </button>

          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--maroon)', display: 'flex' }}
            aria-label="Account"
          >
            <HiOutlineUser size={20} />
          </button>

          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--maroon)', display: 'flex', position: 'relative' }}
            aria-label="Cart"
          >
            <HiOutlineShoppingBag size={20} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -6,
                  right: -8,
                  backgroundColor: 'var(--maroon)',
                  color: 'var(--cream)',
                  borderRadius: '50%',
                  fontSize: '0.55rem',
                  width: 16,
                  height: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}