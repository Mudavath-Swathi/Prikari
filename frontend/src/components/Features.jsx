import { features } from '../data/features'

export default function Features() {
  return (
    <section
      style={{
        backgroundColor: 'var(--maroon)',
        padding: '36px 40px',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
        }}
      >
        {features.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
              }}
            >
              {/* Icon box */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  border: '1px solid rgba(201,147,58,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: 'var(--gold)',
                }}
              >
                <Icon size={22} />
              </div>

              {/* Text */}
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--cream)',
                    marginBottom: 4,
                    letterSpacing: '0.03em',
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.85rem',
                    color: 'rgba(245,240,232,0.7)',
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}