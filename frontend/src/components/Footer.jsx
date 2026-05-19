import logo from '../assets/images/logo.png'
import {
  PiInstagramLogoLight,
  PiWhatsappLogoLight,
  PiPinterestLogoLight,
  PiMapPinLight,
  PiPhoneLight,
  PiEnvelopeLight,
} from 'react-icons/pi'

const quickLinks = ['Home', 'Collection', 'About Us', 'The Craft', 'Q/A', 'Contact']
const customerCare = ['Shipping & Delivery', 'Returns & Exchange', 'Care Instructions', 'FAQs']

const socials = [
  { icon: PiInstagramLogoLight, href: 'https://instagram.com', label: 'Instagram' },
  { icon: PiWhatsappLogoLight, href: 'https://whatsapp.com', label: 'WhatsApp' },
  { icon: PiPinterestLogoLight, href: 'https://pinterest.com', label: 'Pinterest' },
]

const contact = [
  { icon: PiMapPinLight, text: 'Machilipatnam, Andhra Pradesh, India' },
  { icon: PiPhoneLight, text: '+91 91000 12345' },
  { icon: PiEnvelopeLight, text: 'hello@prikari.com' },
]

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--maroon-bg)',
      color: 'var(--cream)',
      padding: '72px 40px 32px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.2fr 1.6fr',
          gap: '3rem',
          paddingBottom: 48,
          borderBottom: '1px solid rgba(245,240,232,0.08)',
        }}>

          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="Prikari"
              style={{
                height: 56,
                width: 'auto',
                objectFit: 'contain',
                marginBottom: 16,
              }}
            />
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '0.88rem',
              color: 'rgba(245,240,232,0.6)',
              lineHeight: 1.8, marginBottom: 24,
            }}>
              Rooted in Machilipatnam.<br />
              Inspired by heritage.<br />
              Made for today.
            </p>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 12 }}>
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                    style={{
                      width: 36, height: 36,
                      border: '1px solid rgba(245,240,232,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'rgba(245,240,232,0.7)', transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--gold)'
                      e.currentTarget.style.color = 'var(--gold)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(245,240,232,0.2)'
                      e.currentTarget.style.color = 'rgba(245,240,232,0.7)'
                    }}
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.08em', marginBottom: 20 }}>
              Quick Links
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.88rem', color: 'rgba(245,240,232,0.6)', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
                  >{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.08em', marginBottom: 20 }}>
              Customer Care
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {customerCare.map((item) => (
                <li key={item} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.88rem', color: 'rgba(245,240,232,0.6)', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.08em', marginBottom: 20 }}>
              Contact Us
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {contact.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 14 }}>
                    <Icon size={15} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.6 }}>
                      {item.text}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.08em', marginBottom: 8 }}>
              Newsletter
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.7, marginBottom: 16 }}>
              Sign up for updates on new arrivals, offers and more.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input type="email" placeholder="Enter your email" className="input-field" />
              <button style={{
                padding: '10px 0', backgroundColor: 'var(--gold)', color: 'var(--cream)',
                border: 'none', cursor: 'pointer',
                fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem', letterSpacing: '0.1em',
                transition: 'background 0.2s',
              }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--gold-light)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--gold)')}
              >Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ paddingTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.78rem', color: 'rgba(245,240,232,0.35)', letterSpacing: '0.04em' }}>
            © 2025 _prikari_. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms & Conditions'].map((item) => (
              <a key={item} href="#" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.78rem', color: 'rgba(245,240,232,0.35)', letterSpacing: '0.04em', transition: 'color 0.15s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,240,232,0.35)')}
              >{item}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}