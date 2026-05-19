import { instagramPosts } from '../data/instagramPosts'
import { PiInstagramLogoLight, PiHeartLight } from 'react-icons/pi'
import saree1 from '../assets/images/saree-1.jpeg'
import duppata1 from '../assets/images/duppata-1.jpeg'
import arrivals from '../assets/images/arrivals.jpeg'
import fabricCloseup from '../assets/images/fabric-closeup.jpeg'
import craftProcess from '../assets/images/craft-process.jpeg'

const galleryImages = [saree1, duppata1, arrivals, fabricCloseup, craftProcess]

export default function InstagramGallery() {
  return (
    <section style={{ backgroundColor: 'var(--cream-dark)', padding: '100px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="section-label" style={{ justifyContent: 'center', marginBottom: 12 }}>Follow Our Journey</p>
          <h2 className="section-heading" style={{ marginBottom: 12 }}>We're on Instagram</h2>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem',
            color: 'var(--maroon)', letterSpacing: '0.08em',
          }}>
            <PiInstagramLogoLight size={18} /> @prikari
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
          {instagramPosts.map((post, i) => (
            <a key={post.id} href={post.href} target="_blank" rel="noreferrer"
              style={{ position: 'relative', display: 'block', aspectRatio: '1/1', overflow: 'hidden' }}
            >
              <img
                src={galleryImages[i]}
                alt={`Post ${post.id}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.07)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div
                style={{
                  position: 'absolute', inset: 0, backgroundColor: 'rgba(92,26,26,0.55)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: 6, opacity: 0, transition: 'opacity 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
              >
                <PiInstagramLogoLight size={28} style={{ color: 'var(--cream)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--cream)', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem' }}>
                  <PiHeartLight size={14} /> {post.likes}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}