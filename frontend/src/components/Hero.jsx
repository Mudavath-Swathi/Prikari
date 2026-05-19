import heroModel from '../assets/images/hero-model.png'
import bapuLeft from '../assets/images/bapu-left.jpeg'
import background from '../assets/images/background.jpeg'

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      paddingTop: 90,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* ── Background image ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* ── Cream overlay to keep text readable ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundColor: 'rgba(245,240,232,0.82)',
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '60px 40px',
        display: 'flex', alignItems: 'center', gap: 48,
        width: '100%', position: 'relative', zIndex: 2,
      }}>

        {/* ── Left — Text ── */}
        <div style={{ flex: 1 }}>
          <p className="section-label" style={{ marginBottom: 16 }}>Heritage Woven. Stories Worn.</p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)',
            fontWeight: 600, color: 'var(--text-dark)',
            lineHeight: 1.1, marginBottom: 20,
          }}>
            Where Tradition<br />
            Finds a New{' '}
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Thread</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, width: 64, backgroundColor: 'var(--gold)', opacity: 0.6 }} />
            <svg width="10" height="10" viewBox="0 0 10 10">
              <circle cx="5" cy="5" r="2" fill="var(--gold)" />
              <circle cx="5" cy="5" r="4.5" stroke="var(--gold)" strokeWidth="0.5" fill="none" />
            </svg>
          </div>

          <p className="body-text" style={{ maxWidth: 380, marginBottom: 40, fontSize: '1.05rem' }}>
            Handcrafted Kanchi × Kalamkari sarees and dupattas<br />
            inspired by Telugu heritage and made for today.
          </p>

          <div style={{ display: 'flex', gap: 16 }}>
            <button className="btn-primary">Explore Collection &nbsp;→</button>
            <button className="btn-outline">Our Story</button>
          </div>
        </div>

        {/* ── Right — Hero visual ── */}
        <div style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          minHeight: 560,
        }}>
          {/* Maroon arch behind model */}
          <div className="arch" style={{
            position: 'absolute',
            width: 320, height: 460,
            backgroundColor: 'var(--maroon)',
            bottom: 0, left: 20, zIndex: 0,
          }} />

          {/* Hero model */}
          <img
            src={heroModel}
            alt="Woman in Kalamkari saree"
            style={{
              position: 'relative', zIndex: 1,
              height: 520, width: 'auto',
              objectFit: 'contain', objectPosition: 'bottom',
              flexShrink: 0,
            }}
          />

          {/* Bapu illustration — beside model to the right */}
          <img
            src={bapuLeft}
            alt="Kalamkari art illustration"
            style={{
              position: 'relative', zIndex: 2,
              height: 300, width: 'auto',
              objectFit: 'contain',
              alignSelf: 'center',
              marginLeft: 16,
              flexShrink: 0,
            }}
          />
        </div>
      </div>
    </section>
  )
}