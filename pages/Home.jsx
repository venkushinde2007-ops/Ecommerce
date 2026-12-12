import Slider from "../component/Slider";
import CarCard from "../component/CarCard";
import Car11 from '../assets/Car11.png'
import Car22 from '../assets/Car22.png'
import Car33 from '../assets/Car33.png'
import Car44 from '../assets/Car44.png'
import Car55 from '../assets/Car55.png'
import Car66 from '../assets/Car66.png'

import Footer from "../component/Footer";
function Home() {

  const cars = [
    {
      name: "Swift Dzire",
      price: 2500,
      seats: 5,
      fuel: "Petrol",
      image:Car11
    },
    {
      name: "Hyundai Creta",
      price: 3500,
      seats: 5,
      fuel: "Diesel",
      image: Car22
    },
    {
      name: "Toyota Innova",
      price: 4500,
      seats: 7,
      fuel: "Diesel",
      image: Car33
    },
    {
      name: "Mahindra Thar",
      price: 4000,
      seats: 5,
      fuel: "Diesel",
      image: Car44
    },
    {
      name: "Ertiga",
      price: 3200,
      seats: 6,
      fuel: "Petrol & CNG",
      image: Car55
    },
    {
      name: "TATA Tiago",
      price: 2800,
      seats: 5,
      fuel: "Petrol & CNG",
      image: Car66
    }
  ];

  return (
    <div>

      {/* Slider Section */}
      <Slider />

      {/* Heading */}
      <h1 style={{ textAlign: "center", marginTop: "40px" }}>
        Available Cars
      </h1>

      {/* Car List */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "30px"
        }}
      >
        {cars.map((car, index) => (
          <CarCard
            key={index}
            name={car.name}
            price={car.price}
            seats={car.seats}
            fuel={car.fuel}
            image={car.image}
          />
        ))}
      </div>

<p style={{textAlign:"center", marginTop:"40px", fontSize:"18px"}}>
Drive your journey with comfort and reliability. Book your ride today with  Swami Smarath Rental Car's.
</p>

<Footer />
    </div>
  );
}

export default Home;