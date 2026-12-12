import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Swami Smarath Rental Car's
      </div>

       <ul className="nav-links">
        <li><Link to="/home
        ">Home</Link></li>
        <li><Link to="/Car">Cars</Link></li>
        <li><Link to="/booking">Booking</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul> 

      <button className="login-btn">Login</button>

    </nav>
  );
}

export default Navbar;