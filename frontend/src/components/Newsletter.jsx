import { useState } from 'react'
import { PiEnvelopeLight } from 'react-icons/pi'
import background from '../assets/images/background.jpeg'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section style={{
      position: 'relative',
      padding: '96px 40px',
      overflow: 'hidden',
    }}>
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      {/* Maroon overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundColor: 'rgba(61,15,15,0.92)',
      }} />

      {/* Decorative botanical SVG left */}
      <div style={{ position: 'absolute', left: 40, top: '50%', transform: 'translateY(-50%)', opacity: 0.12, zIndex: 2, pointerEvents: 'none' }}>
        <svg width="100" height="280" viewBox="0 0 100 280" fill="none">
          <path d="M50 280 C50 200 10 160 20 100 C30 40 50 0 50 0" stroke="var(--cream)" strokeWidth="1.2" fill="none"/>
          <path d="M50 200 C32 175 6 165 14 148" stroke="var(--cream)" strokeWidth="0.8" fill="none"/>
          <path d="M50 145 C68 120 90 110 82 93" stroke="var(--cream)" strokeWidth="0.8" fill="none"/>
          <circle cx="14" cy="148" r="6" stroke="var(--cream)" strokeWidth="0.6" fill="none"/>
          <circle cx="82" cy="93" r="7" stroke="var(--cream)" strokeWidth="0.6" fill="none"/>
        </svg>
      </div>

      {/* Decorative botanical SVG right */}
      <div style={{ position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%) scaleX(-1)', opacity: 0.12, zIndex: 2, pointerEvents: 'none' }}>
        <svg width="100" height="280" viewBox="0 0 100 280" fill="none">
          <path d="M50 280 C50 200 10 160 20 100 C30 40 50 0 50 0" stroke="var(--cream)" strokeWidth="1.2" fill="none"/>
          <path d="M50 200 C32 175 6 165 14 148" stroke="var(--cream)" strokeWidth="0.8" fill="none"/>
          <path d="M50 145 C68 120 90 110 82 93" stroke="var(--cream)" strokeWidth="0.8" fill="none"/>
          <circle cx="14" cy="148" r="6" stroke="var(--cream)" strokeWidth="0.6" fill="none"/>
          <circle cx="82" cy="93" r="7" stroke="var(--cream)" strokeWidth="0.6" fill="none"/>
        </svg>
      </div>

      {/* Gold top border line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 2,
        background: 'linear-gradient(to right, transparent, var(--gold), transparent)',
        zIndex: 3,
      }} />

      {/* Gold bottom border line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 2,
        background: 'linear-gradient(to right, transparent, var(--gold), transparent)',
        zIndex: 3,
      }} />

      {/* Content */}
      <div style={{
        maxWidth: 600, margin: '0 auto',
        textAlign: 'center',
        position: 'relative', zIndex: 4,
      }}>
        {/* Icon */}
        <div style={{
          width: 52, height: 52,
          border: '1px solid rgba(201,147,58,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          color: 'var(--gold)',
        }}>
          <PiEnvelopeLight size={24} />
        </div>

        <p className="section-label" style={{ justifyContent: 'center', marginBottom: 12, color: 'var(--gold-light)' }}>
          Stay in the loop
        </p>

        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2rem, 4vw, 2.8rem)',
          fontWeight: 600, color: 'var(--cream)',
          lineHeight: 1.2, marginBottom: 16,
        }}>
          Join the Prikari Circle
        </h2>

        {/* Gold ornament */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', opacity: 0.4 }} />
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path d="M5 0 C6 2.5 7.5 3.5 10 5 C7.5 6.5 6 7.5 5 10 C4 7.5 2.5 6.5 0 5 C2.5 3.5 4 2.5 5 0Z" fill="var(--gold)" opacity="0.6"/>
          </svg>
          <div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', opacity: 0.4 }} />
        </div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1rem', color: 'rgba(245,240,232,0.7)',
          lineHeight: 1.75, marginBottom: 36,
        }}>
          Be the first to know about new arrivals, exclusive offers,<br />
          and stories from our artisans.
        </p>

        {/* Form */}
        {submitted ? (
          <div style={{
            padding: '16px 24px',
            border: '1px solid rgba(201,147,58,0.4)',
            color: 'var(--gold-light)',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1rem', letterSpacing: '0.05em',
          }}>
            ✿ &nbsp; Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 0, maxWidth: 480, margin: '0 auto' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="input-field"
              style={{ flex: 1 }}
            />
            <button type="submit" style={{
              padding: '0 28px',
              backgroundColor: 'var(--gold)',
              color: 'var(--cream)',
              border: 'none', cursor: 'pointer',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '0.9rem', letterSpacing: '0.1em',
              whiteSpace: 'nowrap', flexShrink: 0,
              transition: 'background 0.2s',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--gold-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--gold)')}
            >
              Subscribe
            </button>
          </form>
        )}

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.75rem',
          color: 'rgba(245,240,232,0.35)',
          marginTop: 16, letterSpacing: '0.05em',
        }}>
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}