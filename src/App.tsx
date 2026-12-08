
import { useState } from 'react'
import './App.css'
import Products from './components/Products'
import About from './components/About'
import Industries from './components/Industries'
import WhyChooseUs from './components/WhyChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Navigation */}
      <header className="site-header">
        <nav className="navbar">
          <a href="#" className="brand" onClick={closeMenu}>
            SUPATEK<span>.</span>
            <small>POLYMER SUPPLY</small>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#industries" onClick={closeMenu}>Industries</a>
            <a href="#contact" className="nav-contact" onClick={closeMenu}>
              Contact Us <span>↗</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              <span></span> POLYMER & INDUSTRIAL MATERIALS
            </p>

            <h1>
              Powering Industry
              <br />
              Through <span>Quality</span>
              <br />
              Polymer Supply.
            </h1>

            <p className="hero-description">
              Your trusted supply partner for plastic raw materials,
              masterbatch colours and industrial nylon solutions.
            </p>

            <div className="hero-actions">
              <a href="#products" className="btn-primary">
                Explore Our Products <span>↗</span>
              </a>

              <a href="#about" className="btn-secondary">
                Discover SUPATEK
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line"></span>
              SUPPLYING MATERIALS. SUPPORTING INDUSTRY.
            </div>
          </div>

          <div className="hero-visual">
            {/* <div className="visual-overlay">
              <span>INDUSTRIAL MATERIALS</span>
              <strong>Built for Industry.</strong>
            </div> */}

            <video width="640" height="360" controls>
              {/* For a file at public/videos/intro.mp4 */}
              <source src="/supatek.mp4" type="video/mp4" />
            </video>
  

          </div>
        </section>
        <Products />
        <About />
        <Industries />
        <WhyChooseUs />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

export default App
