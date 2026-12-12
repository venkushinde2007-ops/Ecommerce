import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>Swami Smarath Rental Car's</h3>
          <p>
            We provide reliable and affordable car rental services for your
            comfortable journeys.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Cars</p>
          <p>Booking</p>
          <p>Contact</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Maharashtra, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ info@saitravels.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Swami Smarath Rental Car's | All Rights Reserved</p>
      </div>

    </footer>
  );
}

export default Footer;