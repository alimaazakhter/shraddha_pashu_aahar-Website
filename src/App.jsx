import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Droplets,
  Layers3,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Milk,
  PhoneCall,
  Send,
  Wheat,
  X,
} from 'lucide-react'

const CONTACT_EMAIL = 'patelamit.10466@gmail.com'
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''

const products = [
  {
    name: 'Cotton seed oil cake',
    detail: 'An oilseed feed ingredient for cattle and dairy ration planning.',
    icon: Layers3,
  },
  {
    name: 'Corn germ oil cake',
    detail: 'A corn-based ingredient to consider as part of a balanced feed mix.',
    icon: Wheat,
  },
  {
    name: 'Maize cake cattle feed',
    detail: 'Maize-based feed for everyday cattle and dairy farm requirements.',
    icon: Milk,
  },
  {
    name: 'Corn oil',
    detail: 'Available alongside the business’s feed and grain offerings.',
    icon: Droplets,
  },
  {
    name: 'Related grains & seeds',
    detail: 'Additional ingredients for local cattle and dairy feed needs.',
    icon: Leaf,
  },
]

const navLinks = [
  { label: 'Our story', href: '#our-story' },
  { label: 'Our range', href: '#our-range' },
  { label: 'Feed guide', href: '#feed-guide' },
  { label: 'Find us', href: '#find-us' },
  { label: 'Contact', href: '#contact' },
]

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Shraddha Pashu Aahar home">
      <span className="brand-mark" aria-hidden="true">
        <Wheat size={25} strokeWidth={1.7} />
      </span>
      <span className="brand-copy">
        <span className="brand-name">Shraddha</span>
        <span className="brand-subtitle">PASHU AAHAR</span>
      </span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactStatus, setContactStatus] = useState('')
  const [contactStatusType, setContactStatusType] = useState('')
  const [submittedName, setSubmittedName] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14 })

    document.documentElement.classList.add('motion-ready')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleContactSubmit = async (event) => {
    event.preventDefault()

    if (!WEB3FORMS_ACCESS_KEY) {
      setContactStatusType('error')
      setContactStatus('Automatic email setup pending hai. Free Web3Forms access key set hone tak WhatsApp se message karein.')
      return
    }

    const form = event.currentTarget
    const formData = Object.fromEntries(new FormData(form))
    setContactStatus('')
    setIsSending(true)
    setContactStatusType('sending')
    setContactStatus('Message bheja ja raha hai…')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Website enquiry: ${formData.topic}`,
          from_name: 'Shraddha Pashu Aahar',
          replyto: formData.email,
          botcheck: '',
        }),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed')
      }

      setSubmittedName(formData.name.trim())
      setSubmittedEmail(formData.email.trim())
      form.reset()
      setContactStatusType('success')
    } catch {
      setContactStatusType('error')
      setContactStatus('Message send nahi hua. Kripya WhatsApp se contact karein ya thodi der baad try karein.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="nav-cta" href="#find-us" onClick={closeMenu}>
              Visit us <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span /> Cattle & dairy feed · Virpur, Gujarat</p>
            <h1>Good feed for the work of <em>every day.</em></h1>
            <p className="hero-description">
              Feed essentials for cattle, calves and dairy farms, from a local business rooted in Virpur.
            </p>
            <p className="hero-tagline">Poshan Sahi, Utpadan Sahi</p>
            <a className="text-link" href="#our-range">
              Explore our range <ArrowRight size={17} />
            </a>
            <div className="hero-note">
              <span className="note-icon"><Wheat size={17} /></span>
              <span>Feed ingredients for<br />the local dairy community</span>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <img src="/images/shraddha-storefront.jpeg" alt="Shraddha Pashu Aahar shop in Virpur, stocked with cattle feed bags" />
            <div className="image-caption"><span>Aapka apna Shraddha Pashu Aahar · Virpur</span><span>SHOP / 01</span></div>
            <span className="hero-stamp" aria-hidden="true"><Wheat size={22} /><span>From<br />Virpur</span></span>
          </div>
        </section>

        <section className="intro-band" id="our-story">
          <div className="section-wrap intro-inner" data-reveal>
            <div className="section-kicker"><span>01</span> A local name in cattle feed</div>
            <div className="intro-copy">
              <h2>For the herds that<br /><em>keep us moving.</em></h2>
              <div>
                <p>
                  Shraddha Pashu Aahar is a proprietorship based in Virpur, Gujarat, supplying cattle-feed ingredients and dairy essentials.
                </p>
                <p>
                  From oil cakes to grains and seeds, our reported range is made for the everyday needs of cattle and dairy farms.
                </p>
                <a className="text-link" href="#find-us">More about us <ArrowRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <div className="feed-ribbon" aria-label="Gaay-bhais, bachhde, cattle feed. Poshan Sahi, Utpadan Sahi.">
          <div className="feed-ribbon-track" aria-hidden="true">
            {Array.from({ length: 8 }, (_, copy) => (
              <div className="feed-ribbon-group" key={copy}>
                <span>Gaay-bhais</span><span className="ribbon-dot">·</span>
                <span>Bachhde</span><span className="ribbon-dot">·</span>
                <span>Cattle feed</span><span className="ribbon-dot">·</span>
                <span>Poshan Sahi, Utpadan Sahi</span>
              </div>
            ))}
          </div>
        </div>

        <section className="range-section section-wrap" id="our-range">
          <div className="range-heading" data-reveal>
            <div>
              <div className="section-kicker"><span>02</span> What we offer</div>
              <h2>Feed essentials,<br /><em>thoughtfully chosen.</em></h2>
            </div>
            <p>Oil cakes, maize feed, corn oil and grains for cattle and dairy needs. Har pashu ke liye sahi mix uski age aur roz ki zaroorat par depend karta hai.</p>
          </div>
          <div className="range-content">
            <div className="range-photo" data-reveal>
              <div className="range-image-frame">
                <img src="/images/cattle-feed-commons.jpg" alt="Close-up of cattle feed pellets" loading="lazy" />
                <span className="photo-label">Cattle feed, up close</span>
              </div>
              <a
                className="photo-credit"
                href="https://commons.wikimedia.org/wiki/File:A_view_of_cattle_feed.JPG"
                target="_blank"
                rel="noreferrer"
              >
                Photo: Thamizhpparithi Maari · CC BY-SA 3.0
              </a>
            </div>
            <div className="product-list" data-reveal>
              {products.map(({ name, detail, icon: Icon }, index) => (
                <div className="product-row" key={name} style={{ '--row-index': index }}>
                  <span className="product-number">0{index + 1}</span>
                  <span className="product-icon"><Icon size={20} strokeWidth={1.6} /></span>
                  <span className="product-copy">
                    <span className="product-name">{name}</span>
                    <span className="product-description">{detail}</span>
                  </span>
                </div>
              ))}
              <p className="range-footnote">Availability may vary. Visit us in Virpur for current offerings.</p>
            </div>
          </div>
        </section>

        <section className="feed-guide" id="feed-guide">
          <div className="section-wrap feed-guide-inner">
            <div className="section-kicker"><span>03</span> A little feed guidance</div>
            <div className="feed-guide-layout">
              <div className="feed-guide-copy" data-reveal>
                <h2>Har pashu ki<br /><em>zaroorat alag.</em></h2>
                <p className="guide-intro">Age ho ya doodh ki matra, ration needs badalti hain. Feed chunne aur mix banane me in baaton ka dhyan rakhein:</p>
                <ol className="guide-list">
                  <li><span>01</span><div><strong>Age &amp; stage</strong><p>Calves, growing cattle and lactating animals can have different feed requirements.</p></div></li>
                  <li><span>02</span><div><strong>Complete ration</strong><p>Oil cakes and grains are ingredients; consider the animal’s full daily feed, not one item alone.</p></div></li>
                  <li><span>03</span><div><strong>Expert advice</strong><p>For feed quantities or major diet changes, consult a veterinarian or animal nutrition expert.</p></div></li>
                </ol>
                <p className="guide-hinglish">Sahi mix, sahi salah ke saath.</p>
              </div>
              <figure className="guide-photo" data-reveal>
                <div className="guide-photo-frame">
                  <img src="/images/corn-byproduct-feeding.jpg" alt="Cattle being fed a corn-based feed at a farm" loading="lazy" />
                  <span className="guide-photo-label">Feed, part of the daily farm routine</span>
                </div>
                <figcaption>
                  <a href="https://commons.wikimedia.org/wiki/File:Corn_By-Product_Used_for_Livestock_Feed.jpg" target="_blank" rel="noreferrer">
                    Photo: KSRE Photo · CC BY 2.0
                  </a>
                  <span>Illustrative farm photo</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="field-note">
          <div className="section-wrap field-inner">
            <img data-reveal src="/images/cattle-feeding.jpg" alt="Calves eating feed at a dairy farm" loading="lazy" />
            <div className="field-copy" data-reveal>
              <div className="section-kicker"><span>04</span> For every stage</div>
              <h2>From young calves<br />to <em>milking herds.</em></h2>
              <p className="field-hinglish">Gaay-bhais ho ya bachhde, har stage par poshan ki zaroorat alag hoti hai.</p>
              <p>Feed ki matra pashu ki age, health aur milk yield ke hisaab se badal sakti hai. Sahi ration ke liye veterinarian ya animal nutrition expert se salah lein.</p>
              <a className="text-link" href="#find-us">Find Shraddha Pashu Aahar <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="visit-section section-wrap" id="find-us">
          <div className="visit-copy" data-reveal>
            <div className="section-kicker"><span>05</span> Come by</div>
            <h2>A local business,<br /><em>here in Virpur.</em></h2>
            <p>Find Shraddha Pashu Aahar at its principal place of business:</p>
            <address>
              <MapPin size={20} />
              <span>CH/374, TA-VIRPUR<br />Virpur Mahisagar, District Mahisagar<br />Gujarat 388260, India</span>
            </address>
            <div className="contact-actions">
              <a className="contact-action" href="tel:+919574310466">
                <PhoneCall size={18} />
                <span><small>Call us</small><strong>+91 95743 10466</strong></span>
              </a>
              <a
                className="contact-action whatsapp-action"
                href="https://wa.me/919574310466?text=Namaste%2C%20mujhe%20Pashu%20Aahar%20ke%20products%20ki%20jankari%20chahiye."
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                <span><small>WhatsApp</small><strong>Message us</strong></span>
              </a>
            </div>
            <a
              className="map-link"
              href="https://www.google.com/maps/search/?api=1&query=CH%2F374%2C+TA-VIRPUR%2C+Virpur+Mahisagar%2C+Gujarat+388260"
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="visit-photo" data-reveal>
            <img src="/images/feed-pellets.jpeg" alt="Cattle feed pellets held in hand" loading="lazy" />
            <div className="visit-seal"><Wheat size={20} /><span>SHRADDHA<br />PASHU AAHAR</span></div>
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div className="section-wrap contact-layout">
            <div className="contact-copy" data-reveal>
              <div className="section-kicker"><span>06</span> Get in touch</div>
              <h2>Chaliye,<br /><em>baat karte hain.</em></h2>
              <p>Product availability, feed ingredients, ya kisi bhi sawaal ke liye message bhejein. Hum jald jawab dene ki koshish karenge.</p>
              <a className="contact-email-link" href={`mailto:${CONTACT_EMAIL}`}>
                <Mail size={18} /> {CONTACT_EMAIL}
              </a>
              <p className="contact-response-note">Email app na khule? Humein WhatsApp par message karein.</p>
              <a
                className="contact-whatsapp-link"
                href="https://wa.me/919574310466?text=Namaste%2C%20mujhe%20Pashu%20Aahar%20ke%20products%20ki%20jankari%20chahiye."
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> WhatsApp par baat karein
              </a>
            </div>

            {contactStatusType === 'success' ? (
              <div className="contact-form contact-success" role="status" aria-live="polite">
                <span className="success-mark"><CircleCheck size={30} strokeWidth={1.7} /></span>
                <p className="success-kicker">ENQUIRY SENT</p>
                <h3>Shukriya, {submittedName}!</h3>
                <p className="success-copy">Aapka message Shraddha Pashu Aahar tak pahunch gaya hai.</p>
                <div className="success-recipient">
                  <span>Reply is email par aayega</span>
                  <strong>{submittedEmail}</strong>
                </div>
                <p className="success-footnote">Reply na mile toh apna Spam folder bhi check kar lena.</p>
                <button
                  className="send-another-link"
                  type="button"
                  onClick={() => {
                    setContactStatus('')
                    setContactStatusType('')
                    setSubmittedName('')
                    setSubmittedEmail('')
                  }}
                >
                  Send another enquiry <ArrowRight size={16} />
                </button>
              </div>
            ) : (
            <form className="contact-form" onSubmit={handleContactSubmit} data-reveal>
              <div className="contact-form-heading">
                <div>
                  <span className="form-kicker">SHRADDHA PASHU AAHAR</span>
                  <h3>Send an enquiry</h3>
                </div>
                <span className="form-mark" aria-hidden="true"><Mail size={19} /></span>
              </div>
              <div className="form-fields">
                <label className="form-field">
                  <span>Your name <b>*</b></span>
                  <input autoComplete="name" maxLength="80" name="name" placeholder="Name" required />
                </label>
                <label className="form-field">
                  <span>Email address <b>*</b></span>
                  <input autoComplete="email" maxLength="254" name="email" placeholder="you@example.com" required type="email" />
                </label>
                <label className="form-field">
                  <span>Phone number <small>Optional</small></span>
                  <input autoComplete="tel" maxLength="25" name="phone" placeholder="Your phone number" type="tel" />
                </label>
                <label className="form-field">
                  <span>What is it about? <b>*</b></span>
                  <select defaultValue="Product enquiry" name="topic">
                    <option>Product enquiry</option>
                    <option>Feed availability</option>
                    <option>Bulk order</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="form-field form-field-wide">
                  <span>Your message <b>*</b></span>
                  <textarea maxLength="1500" name="message" placeholder="Aapko kis product ya jankari ki zaroorat hai?" required rows="4" />
                </label>
              </div>
              <div className="form-submit-row">
                <button className="contact-submit" disabled={isSending} type="submit">
                  {isSending ? 'Sending…' : 'Send'} <Send size={16} />
                </button>
                <span className="form-required-note">* Required</span>
              </div>
              <p className="form-delivery-note">
                {WEB3FORMS_ACCESS_KEY
                  ? 'Message directly business email par deliver hoga.'
                  : 'Automatic delivery enable karne ke liye free Web3Forms access key set karein.'}
              </p>
              <p className="form-status" data-state={contactStatusType} aria-live="polite" role="status">{contactStatus}</p>
            </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div>
            <BrandMark />
            <p className="footer-tagline">Poshan Sahi, Utpadan Sahi</p>
          </div>
          <div className="footer-address">
            <span className="footer-label">OUR ADDRESS</span>
            <p>CH/374, TA-VIRPUR<br />Virpur Mahisagar, Gujarat 388260</p>
            <a className="footer-phone" href="tel:+919574310466">+91 95743 10466</a>
          </div>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={16} /></a>
        </div>
        <div className="section-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Shraddha Pashu Aahar. All rights reserved.</span>
          <span>Virpur, Gujarat, India</span>
        </div>
      </footer>
    </>
  )
}

export default App