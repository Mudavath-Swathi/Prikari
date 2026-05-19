import fabricCloseup from '../assets/images/fabric-closeup.jpeg'

export default function StorySection() {
  return (
    <section style={{ backgroundColor: 'var(--cream)', padding: '100px 40px', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '5rem', alignItems: 'center',
        position: 'relative', zIndex: 2,
      }}>
        {/* Left */}
        <div>
          <p className="section-label" style={{ marginBottom: 14 }}>Our Story ✿</p>
          <h2 className="section-heading" style={{ marginBottom: 24 }}>
            A Thread from<br />Home to Heart
          </h2>
          <svg width="24" height="24" viewBox="0 0 24 24" style={{ marginBottom: 20, opacity: 0.5 }}>
            <path d="M12 2 C13 7 18 9 18 12 C18 15 13 17 12 22 C11 17 6 15 6 12 C6 9 11 7 12 2Z" fill="var(--gold)" />
          </svg>
          <p className="body-text" style={{ marginBottom: 20 }}>
            Born in Machilipatnam, a town known for its rich weaving and Kalamkari heritage,{' '}
            <strong style={{ color: 'var(--maroon)' }}>Prikari</strong> is a small step towards keeping our roots alive.
          </p>
          <p className="body-text" style={{ marginBottom: 40 }}>
            Our first collection celebrates the timeless beauty of Kanchi borders and the soulful art of Kalamkari –
            blended on wood-pulp silk, perfect for today's world.
          </p>
          <button className="btn-primary">Know Our Journey &nbsp;→</button>
        </div>

        {/* Right */}
        <div style={{ position: 'relative' }}>
          <img src={fabricCloseup} alt="Kalamkari fabric close-up" style={{
            width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block',
          }} />

          {/* Quote card */}
          <div className="quote-card" style={{
            position: 'absolute', right: -28, bottom: -28,
            width: 220, padding: '24px',
          }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', color: 'var(--gold)', lineHeight: 0.6, marginBottom: 12 }}>❝</div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', color: 'var(--text-dark)', fontStyle: 'italic', lineHeight: 1.65 }}>
              It's not just fabric, it's art that you can wear.
            </p>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', color: 'var(--gold)', lineHeight: 0.6, textAlign: 'right', marginTop: 12 }}>❞</div>
          </div>
        </div>
      </div>
    </section>
  )
}