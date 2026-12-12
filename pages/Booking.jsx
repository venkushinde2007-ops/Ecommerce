import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

function Booking() {
const navigate2=useNavigate();
const Home = ()=>{
  navigate2("/")
}
  const location = useLocation();
  const selectedCar = location.state?.name || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    car: selectedCar,
    pickupDate: "",
    returnDate: "",
    location: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Phone validation
    if (formData.phone.length !== 10) {
      alert("Enter valid 10-digit phone number");
      return;
    }

    // Date validation
    if (formData.returnDate < formData.pickupDate) {
      alert("Return date must be after pickup date");
      return;
    }

    // ✅ Show data in console
    console.log("Booking Data:", formData);
    console.table(formData); // optional (nice table view)

    alert("🚗 Ride Booked Successfully!");

    setFormData({
      name: "",
      phone: "",
      car: "",
      pickupDate: "",
      returnDate: "",
      location: ""
    });
  };

  return (
    <div className="booking-container">

      <h2>Car Booking</h2>

      {/* Show selected car */}
      {selectedCar && (
        <p style={{ textAlign: "center", fontWeight: "bold" }}>
          Selected Car: {selectedCar}
        </p>
      )}

      <form className="booking-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="car"
          value={formData.car}
          onChange={handleChange}
          required
        >
          <option value="">Select Car</option>
          <option value="Swift Dzire">Swift Dzire</option>
          <option value="Hyundai Creta">Hyundai Creta</option>
          <option value="Toyota Innova">Toyota Innova</option>
          <option value="Mahindra Thar">Mahindra Thar</option>
          <option value="Ertiga">Ertiga</option>
          <option value="TATA Tiago">TATA Tiago</option>
          <option value="Audi Q3">Audi Q3</option>
          <option value="Mercedes A-Class Limousine">Mercedes A-Class</option>
          <option value="Discovery">Discovery</option>
        </select>

        <label>Pickup Date</label>
        <input
          type="date"
          name="pickupDate"
          value={formData.pickupDate}
          onChange={handleChange}
          required
        />

        <label>Return Date</label>
        <input
          type="date"
          name="returnDate"
          value={formData.returnDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Pickup Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn" onClick={Home}>
          Book Ride
        </button>

      </form>

    </div>
  );
}

export default Booking;