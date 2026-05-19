import { useState } from 'react'
import { testimonials } from '../data/testimonials'
import { PiArrowLeftLight, PiArrowRightLight, PiStarFill } from 'react-icons/pi'

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  return (
    <section style={{ backgroundColor: 'var(--cream)', padding: '100px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <p className="section-label" style={{ justifyContent: 'center', marginBottom: 12 }}>Loved by Many 💛</p>
          <h2 className="section-heading" style={{ marginBottom: 20 }}>Stories from Our Customers</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', opacity: 0.5 }} />
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M7 0 L8.5 5 L14 5 L9.5 8.5 L11 14 L7 10.5 L3 14 L4.5 8.5 L0 5 L5.5 5 Z" fill="var(--gold)" opacity="0.6" />
            </svg>
            <div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', opacity: 0.5 }} />
          </div>
        </div>

        {/* Cards + Arrows */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>

          {/* Prev */}
          <button onClick={prev} aria-label="Previous" style={{
            width: 44, height: 44, borderRadius: '50%',
            backgroundColor: 'var(--maroon)', color: 'var(--cream)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <PiArrowLeftLight size={20} />
          </button>

          {/* Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {testimonials.map((item, i) => (
              <div key={item.id} className={`testimonial-card${i === active ? ' active' : ''}`}>
                {/* Stars */}
                <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                  {[...Array(item.stars)].map((_, s) => (
                    <PiStarFill key={s} size={14} style={{ color: 'var(--gold)' }} />
                  ))}
                </div>

                {/* Text */}
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem', fontStyle: 'italic',
                  color: 'var(--text-dark)', lineHeight: 1.75, marginBottom: 24,
                }}>
                  "{item.text}"
                </p>

                {/* Author — initials avatar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    backgroundColor: 'var(--maroon)',
                    border: '2px solid var(--gold)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem', fontWeight: 600, color: 'var(--cream)',
                    flexShrink: 0,
                  }}>
                    {item.initial}
                  </div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--text-mid)' }}>
                    — {item.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Next */}
          <button onClick={next} aria-label="Next" style={{
            width: 44, height: 44, borderRadius: '50%',
            backgroundColor: 'var(--maroon)', color: 'var(--cream)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <PiArrowRightLight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 36 }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: i === active ? 24 : 8, height: 8,
              borderRadius: 4, border: 'none', cursor: 'pointer', padding: 0,
              backgroundColor: i === active ? 'var(--maroon)' : 'rgba(92,26,26,0.2)',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>

      </div>
    </section>
  )
}