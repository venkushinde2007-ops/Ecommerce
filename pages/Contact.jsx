import "./Contact.css";
import Footer from "../component/Footer";
import Splash from "../component/Splash";

function Contact() {
  return (
    <div className="contact-container">
<Splash />
      <h1>Contact Us</h1>
      <p className="contact-text">
        Welcome to <b>Swami Smarath Rental Car's</b>.  
        We provide reliable and comfortable car rental services for your journey.
        Feel free to contact us anytime for bookings or inquiries.
      </p>

      <div className="contact-box">

        <div className="contact-item">
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-item">
          <h3>📧 Email</h3>
          <p>swamismarathrental@gmail.com</p>
        </div>

        <div className="contact-item">
          <h3>📸 Instagram</h3>
          <p>@swamismarath_rentalcars</p>
        </div>

        <div className="contact-item">
          <h3>📍 Location</h3>
          <p>Maharashtra, India</p>
        </div>

      </div>

      <p className="contact-footer">
        🚗 Thank you for choosing <b>Swami Smarath Rental Car's</b>.  
        Your comfort and safety are our priority.
      </p>
<Footer />
    </div>
  );
}

export default Contact;