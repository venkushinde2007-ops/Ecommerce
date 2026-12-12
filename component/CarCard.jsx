import "./CarCard.css";
import { useNavigate} from "react-router-dom";
function CarCard({name, price, image, seats, fuel}) {
  const navigate = useNavigate();
  const Booking = ()=>{
    navigate("/booking")
  }
  return (
    <div className="car-card">

      <img src={image} alt={name} className="car-img" />

      <h3>{name}</h3>

      <p>Seats: {seats}</p>
      <p>Fuel: {fuel}</p>

      <p className="price">₹{price}/day</p>

      <button className="book-btn" onClick={Booking}>Book Now</button>

    </div>
  );
}

export default CarCard;