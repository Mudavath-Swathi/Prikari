import { craftSteps } from '../data/products'
import craftProcess from '../assets/images/craft-process.jpeg'
import { PiHandPalmLight, PiStampLight, PiDropLight, PiSunLight, PiPackageLight } from 'react-icons/pi'

const stepIcons = [PiHandPalmLight, PiStampLight, PiDropLight, PiSunLight, PiPackageLight]

export default function CraftTimeline() {
  return (
    <section style={{ backgroundColor: 'var(--maroon-bg)', padding: '100px 40px' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '5rem', alignItems: 'center',
      }}>
        <div>
          <p className="section-label" style={{ marginBottom: 12, color: 'var(--gold-light)' }}>The Craft</p>
          <h2 className="section-heading-light" style={{ marginBottom: 56 }}>
            Thoughtful.<br />Traditional.<br />Timeless.
          </h2>
          <div style={{ display: 'flex', alignItems: 'flex-start', position: 'relative' }}>
            <div style={{
              position: 'absolute', top: 20, left: '10%', right: '10%',
              height: 1, backgroundColor: 'rgba(201,147,58,0.3)', zIndex: 0,
            }} />
            {craftSteps.map((step, i) => {
              const Icon = stepIcons[i]
              return (
                <div key={step.id} className="craft-step">
                  <div className="craft-step-icon">
                    <Icon size={18} style={{ color: 'var(--gold)' }} />
                  </div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', fontWeight: 600, color: 'var(--cream)', marginBottom: 4 }}>{step.title}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.5 }}>{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <img src={craftProcess} alt="Craft process" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
          <div style={{
            position: 'absolute', top: -12, right: -12, bottom: 12, left: 12,
            border: '1px solid rgba(201,147,58,0.25)', pointerEvents: 'none', zIndex: 0,
          }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'linear-gradient(transparent, rgba(0,0,0,0.55))' }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.78rem', color: 'rgba(245,240,232,0.7)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              Handcrafted with care
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}