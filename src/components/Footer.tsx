
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#" className="brand">
            SUPATEK<span>.</span>
            <small>POLYMER & INDUSTRIAL MATERIALS</small>
          </a>

          <p>
            A distributor of plastic raw materials,
            masterbatch colours and industrial nylon products.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>QUICK LINKS</h3>

          <a href="#about">About Us</a>
          <a href="#products">Our Products</a>
          <a href="#industries">Industries</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-navigation">
          <h3>OUR PRODUCTS</h3>

          <a href="#products">Polymer Materials</a>
          <a href="#products">Masterbatch</a>
          <a href="#products">Nylon Materials</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} SUPATEK. All rights reserved.
        </p>

        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
