import { whyKalamkari } from '../data/products'
import { PiClockCountdownLight, PiLeafLight, PiHandLight } from 'react-icons/pi'
import bapuRight from '../assets/images/bapu-right.jpeg'
import background from '../assets/images/background.jpeg'

const icons = [PiClockCountdownLight, PiLeafLight, PiHandLight]

export default function WhyKalamkari() {
  return (
    <section style={{
      position: 'relative',
      padding: '100px 40px',
      overflow: 'hidden',
    }}>
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />
      {/* Cream overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundColor: 'rgba(245,240,232,0.88)',
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        position: 'relative', zIndex: 3,
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '5rem',
        alignItems: 'center',
      }}>

        {/* ── Left — Bapu right image clearly ── */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          {/* Gold offset border */}
          <div style={{
            position: 'absolute',
            top: -14, left: -14, right: 14, bottom: 14,
            border: '1px solid rgba(201,147,58,0.5)',
            zIndex: 0,
          }} />
          <img
            src={bapuRight}
            alt="Kalamkari art"
            style={{
              width: '100%',
              height: 380,
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
              position: 'relative',
              zIndex: 1,
            }}
          />
          {/* Gold bottom accent */}
          <div style={{
            position: 'absolute', bottom: -1, left: 0, right: 0,
            height: 3,
            background: 'linear-gradient(to right, var(--gold), transparent)',
            zIndex: 2,
          }} />
        </div>

        {/* ── Right — heading + cards ── */}
        <div>
          {/* Heading */}
          <p className="section-label" style={{ marginBottom: 14 }}>Our Passion</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
            fontWeight: 600, color: 'var(--text-dark)',
            lineHeight: 1.1, marginBottom: 16,
          }}>
            Why Kalamkari?
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', opacity: 0.5 }} />
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path d="M6 0 C7 3 9 4.5 12 6 C9 7.5 7 9 6 12 C5 9 3 7.5 0 6 C3 4.5 5 3 6 0Z" fill="var(--gold)" opacity="0.7"/>
            </svg>
          </div>

          <p className="body-text" style={{ marginBottom: 40, maxWidth: 480, fontSize: '1.02rem' }}>
            Kalamkari is more than an art, it's a story told by hand. Each stroke, each color carries a legacy that we are proud to cherish and share.
          </p>

          {/* 3 Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {whyKalamkari.map((item, i) => {
              const Icon = icons[i]
              return (
                <div key={item.id} style={{
                  padding: '1.5rem',
                  background: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(201,147,58,0.2)',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--gold)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(92,26,26,0.12)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,147,58,0.2)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Corner accent */}
                  <div style={{
                    position: 'absolute', top: 0, right: 0,
                    width: 32, height: 32,
                    borderBottom: '1px solid rgba(201,147,58,0.35)',
                    borderLeft: '1px solid rgba(201,147,58,0.35)',
                  }} />

                  <div style={{
                    width: 48, height: 48,
                    border: '1px solid var(--gold)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--gold)', marginBottom: 16,
                    backgroundColor: 'rgba(201,147,58,0.06)',
                  }}>
                    <Icon size={22} />
                  </div>

                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.05rem', fontWeight: 600,
                    color: 'var(--text-dark)', marginBottom: 8,
                  }}>
                    {item.title}
                  </p>

                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.88rem', color: 'var(--text-mid)', lineHeight: 1.65,
                  }}>
                    {item.desc}
                  </p>

                  {/* Bottom gold line */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0,
                    width: '100%', height: 2,
                    background: 'linear-gradient(to right, var(--gold), transparent)',
                    opacity: 0.4,
                  }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}