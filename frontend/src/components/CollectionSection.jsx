import { collections } from '../data/products'
import saree1 from '../assets/images/saree-1.jpeg'
import duppata1 from '../assets/images/duppata-1.jpeg'
import arrivals from '../assets/images/arrivals.jpeg'
import giftBox from '../assets/images/gift-box.png'

const imageMap = {
  'saree-1.jpeg':   saree1,
  'duppata-1.jpeg': duppata1,
  'arrivals.jpeg':  arrivals,
  'gift-box.png':   giftBox,
}

export default function CollectionSection() {
  return (
    <section style={{ backgroundColor: 'var(--cream-dark)', padding: '100px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: 12 }}>Our Collection ✿</p>
        <h2 className="section-heading" style={{ marginBottom: 8 }}>Kanchi × Kalamkari</h2>
        <p className="body-text" style={{ marginBottom: 48, fontSize: '1.05rem' }}>A blend of tradition, art and elegance.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          {collections.map((item) => (
            <a key={item.id} href={item.href} className="collection-card" style={{ display: 'block', textDecoration: 'none' }}>
              <img
                src={imageMap[item.image]}
                alt={item.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div className="overlay" />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', zIndex: 2 }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.2rem', fontWeight: 600, color: 'var(--cream)', marginBottom: 4 }}>
                  {item.label}
                </p>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', color: 'rgba(245,240,232,0.75)' }}>
                  Explore →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 44 }}>
          <a href="#" className="link-gold">View Full Collection →</a>
        </div>
      </div>
    </section>
  )
}