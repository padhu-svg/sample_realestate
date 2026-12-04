import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Compass,
  FileCheck2,
  Handshake,
  House,
  MapPin,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react'

const cities = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Ahmedabad', 'Jaipur', 'Kolkata', 'Other city']
const budgets = ['Flexible / not decided', 'Under ₹50 lakh', '₹50 lakh to ₹1 crore', '₹1 crore to ₹2 crore', '₹2 crore and above']
const heroImage = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=85'

function App() {
  const [city, setCity] = useState('Bengaluru')
  const [intent, setIntent] = useState('Buying a home')
  const [budget, setBudget] = useState(budgets[0])
  const [contactOpen, setContactOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const openContact = (nextIntent = intent) => {
    setIntent(nextIntent)
    setSubmitted(false)
    setContactOpen(true)
  }

  const closeContact = () => setContactOpen(false)

  return (
    <>
      <div className="announcement"><span>AANGAN REALTY · INDIA</span><a href="#services">A more considered way to find home <ArrowRight size={14} /></a></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aangan Realty home">
          <span className="brand-mark"><House size={18} strokeWidth={1.7} /></span>
          <span className="brand-name">aangan<span>REALTY</span></span>
        </a>
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Our services</a>
          <a href="#approach" onClick={() => setMobileMenuOpen(false)}>How we work</a>
          <a href="#cities" onClick={() => setMobileMenuOpen(false)}>Cities</a>
          <button className="nav-contact" onClick={() => { openContact(); setMobileMenuOpen(false) }}>Let&apos;s talk <ArrowRight size={15} /></button>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> PROPERTY GUIDANCE, WITH A HUMAN TOUCH</p>
            <h1 id="hero-title">A home that feels like <em>your next chapter.</em></h1>
            <p className="hero-description">Buying, selling or planning ahead, get clear advice from the first conversation to the final paperwork.</p>
            <a className="hero-link" href="#services">See how we can help <ArrowDownRight size={17} /></a>
            <div className="hero-note"><span className="hero-note-mark"><Compass size={17} /></span><span>Thoughtful moves. Clear next steps.</span></div>
          </div>
          <div className="hero-visual">
            <img src={heroImage} alt="Warm, light-filled contemporary home with natural materials" fetchPriority="high" />
            <div className="hero-photo-caption"><span>ROOM TO GROW, SPACE TO BELONG</span><span>Across India <MapPin size={13} /></span></div>
            <div className="hero-stamp"><span>MADE FOR</span><strong>home</strong><span>MADE FOR YOU</span></div>
          </div>
          <form className="search-panel inquiry-panel" onSubmit={(event) => { event.preventDefault(); openContact() }}>
            <label className="search-field">
              <span>CITY OF INTEREST</span>
              <span className="select-wrap"><MapPin size={16} /><select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Choose a city">{cities.map((place) => <option key={place}>{place}</option>)}</select><ChevronDown size={15} /></span>
            </label>
            <label className="search-field intent-field">
              <span>HOW CAN WE HELP?</span>
              <span className="select-wrap"><select value={intent} onChange={(event) => setIntent(event.target.value)} aria-label="Choose a service"><option>Buying a home</option><option>Selling a property</option><option>Planning an investment</option><option>Relocating</option></select><ChevronDown size={15} /></span>
            </label>
            <label className="search-field budget-field">
              <span>BUDGET RANGE · INR</span>
              <span className="select-wrap"><select value={budget} onChange={(event) => setBudget(event.target.value)} aria-label="Choose a budget">{budgets.map((range) => <option key={range}>{range}</option>)}</select><ChevronDown size={15} /></span>
            </label>
            <button type="submit" className="search-submit"><ArrowRight size={17} /> <span>Start a conversation</span></button>
          </form>
        </section>

        <section className="trust-strip" aria-label="Our commitments">
          <div><ShieldCheck size={21} /><span><strong>Clarity at every step</strong><small>Know what comes next.</small></span></div>
          <div><MapPin size={21} /><span><strong>Local context</strong><small>Advice grounded in your city.</small></span></div>
          <div><Handshake size={22} /><span><strong>Your priorities first</strong><small>Guidance without the pressure.</small></span></div>
        </section>

        <section className="services-section section-shell" id="services">
          <div className="section-heading">
            <div><p className="eyebrow">A PARTNER FOR THE WHOLE JOURNEY</p><h2>Good advice, at every step.</h2><p className="section-intro">No catalogue to scroll through. Just a thoughtful conversation about what matters to you and where you want to go.</p></div>
          </div>
          <div className="service-grid">
            <article className="service-item">
              <span className="service-number">01</span><House size={22} />
              <h3>Buy a home</h3><p>Get clear on location, budget and must-haves. We help you navigate the search and ask better questions along the way.</p>
              <button onClick={() => openContact('Buying a home')}>Talk about buying <ArrowRight size={15} /></button>
            </article>
            <article className="service-item">
              <span className="service-number">02</span><Building2 size={22} />
              <h3>Sell a property</h3><p>Plan your next move with considered pricing, thoughtful presentation and a clear process from enquiry to handover.</p>
              <button onClick={() => openContact('Selling a property')}>Talk about selling <ArrowRight size={15} /></button>
            </article>
            <article className="service-item">
              <span className="service-number">03</span><Compass size={22} />
              <h3>Invest thoughtfully</h3><p>Compare the questions that matter: location, costs, intended use and the due diligence to do before you commit.</p>
              <button onClick={() => openContact('Planning an investment')}>Talk about investing <ArrowRight size={15} /></button>
            </article>
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="approach-image"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85" alt="Carefully considered home interior with warm natural finishes" loading="lazy" /><span className="image-credit">THE DETAILS DESERVE A CLOSER LOOK</span></div>
          <div className="approach-copy"><p className="eyebrow">A STEADY HAND, NOT A HARD SELL</p><h2>Feel informed.<br /><em>Move with confidence.</em></h2><p>Property decisions deserve time, good questions and straight answers. We help you understand the process before you take the next step.</p><p>For documentation, title or approvals, we help you prepare the right questions and connect with qualified local professionals for independent advice.</p><a className="dark-link" href="#cities">Find your city <ArrowRight size={16} /></a><span className="handwritten">One step at a time.</span></div>
        </section>

        <section className="cities-section section-shell" id="cities">
          <div className="section-heading cities-heading"><div><p className="eyebrow">START WITH WHERE</p><h2>Which city feels like your next move?</h2><p className="section-intro">Choose a city and tell us what you have in mind. We&apos;ll shape the conversation around you.</p></div></div>
          <div className="city-grid">{cities.map((place, index) => <button className="city-choice" key={place} onClick={() => { setCity(place); openContact() }}><span className="city-index">{String(index + 1).padStart(2, '0')}</span><strong>{place}</strong><ArrowRight size={16} /></button>)}</div>
        </section>

        <section className="seller-section" id="sell">
          <div className="seller-copy"><p className="eyebrow">YOUR MOVE, YOUR WAY</p><h2>Start with a conversation.<br /><em>Take it from there.</em></h2><p>Share your priorities, your timeline and the city you have in mind. We&apos;ll help you work out a sensible next step.</p><button className="light-button" onClick={() => openContact()}>Talk to our team <ArrowRight size={16} /></button></div>
          <div className="seller-side"><span className="seller-mark"><FileCheck2 size={22} strokeWidth={1.5} /></span><ol className="journey-list"><li><span>01</span>Understand what matters to you</li><li><span>02</span>Build a clear way forward</li><li><span>03</span>Stay by your side through the details</li></ol></div>
        </section>

        <section className="contact-strip"><span>A good property decision starts with feeling informed.</span><button onClick={() => openContact()}>Tell us what you have in mind <ArrowRight size={16} /></button></section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><House size={18} strokeWidth={1.7} /></span><span className="brand-name">aangan<span>REALTY</span></span></a>
        <p>Thoughtful property guidance.<br />For the next chapter you&apos;re building.</p>
        <div className="footer-links"><a href="#services">Our services</a><a href="#approach">How we work</a><a href="#cities">Cities</a><button onClick={() => openContact()}>Get in touch</button></div>
        <div className="footer-bottom"><span>© 2026 Aangan Realty · India</span><span>Buying · Selling · Investing</span></div>
      </footer>

      {contactOpen && <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeContact() }}>
        <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
          <button className="dialog-close" onClick={closeContact} aria-label="Close dialog"><X size={19} /></button>
          <div className="dialog-body">
            {submitted ? <div className="success-state"><span className="success-check"><Check size={23} /></span><p className="eyebrow">THANK YOU</p><h2 id="dialog-title">We have your details.</h2><p>Your next step can start with a thoughtful conversation.</p><button className="dark-button" onClick={closeContact}>Done <ArrowRight size={15} /></button></div> : <>
              <p className="eyebrow">AANGAN REALTY · INDIA</p>
              <h2 id="dialog-title">Let&apos;s talk about your next move.</h2>
              <p className="dialog-description">Share a few details so the conversation starts in the right place.</p>
              <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
                <label>Your name<input name="name" autoComplete="name" placeholder="First and last name" required /></label>
                <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required /></label>
                <label>City<select value={city} onChange={(event) => setCity(event.target.value)}>{cities.map((place) => <option key={place}>{place}</option>)}</select></label>
                <label>I&apos;m interested in<select value={intent} onChange={(event) => setIntent(event.target.value)}><option>Buying a home</option><option>Selling a property</option><option>Planning an investment</option><option>Relocating</option></select></label>
                <label>Approximate budget<select value={budget} onChange={(event) => setBudget(event.target.value)}>{budgets.map((range) => <option key={range}>{range}</option>)}</select></label>
                <button className="dark-button" type="submit">Request a conversation <ArrowRight size={15} /></button>
              </form>
              <p className="form-footnote">Your details stay with our team.</p>
            </>}
          </div>
        </section>
      </div>}
    </>
  )
}

export default App