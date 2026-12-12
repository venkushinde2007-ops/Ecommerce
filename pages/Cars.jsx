import CarCard from "../component/CarCard";
import Footer from "../component/Footer";
import car11 from '../assets/Car11.png'
import car22 from '../assets/Car22.png'
import car33 from '../assets/Car33.png'
import car44 from '../assets/Car44.png'
import car55 from '../assets/Car55.png'
import car66 from '../assets/Car66.png'
import car77 from '../assets/Car77.png'
import car88 from '../assets/Car88.png'
import car99 from '../assets/Car99.png'

function Cars() {

  const cars = [
    {
      name: "Swift Dzire",
      company: "Maruti Suzuki",
      price: 2500,
      seats: 5,
      fuel: "Petrol",
      image: car11
    },
    {
      name: "Hyundai Creta",
      company: "Hyundai",
      price: 3500,
      seats: 5,
      fuel: "Diesel",
      image: car22
    },
    {
      name: "Toyota Innova",
      company: "Toyota",
      price: 4500,
      seats: 7,
      fuel: "Diesel",
      image: car33
    },
      {
      name: "Mahindra Thar",
      company: "Mahindra",
      price: 4500,
      seats: 5,
      fuel: "Petrol",
      image: car44
    },
  {
      name: "Eritga",
      company: "Maruti Suzuki",
      price: 3100,
      seats: 5,
      fuel: "Petrol & CNG",
      image: car55
    },
      {
      name: "TATA Tiago",
      company: "TATA",
      price: 2900,
      seats: 5,
      fuel: "Petrol & CNG",
      image: car66
    },
      {
      name: "Audi Q3",
      company: "Audi",
      price: 11000,
      seats: 5,
      fuel: "Petrol",
      image: car88
    },
      {
      name: "Mercedes A-Class Limousine",
      company: "Mercedes",
      price: 15000,
      seats: 4,
      fuel: "Petrol",
      image: car77
    },
      {
      name: "Discovery",
      company: "Land Rover",
      price: 9200,
      seats: 5,
      fuel: "Petrol",
      image: car99
    },
  ];

  return (
    <div>

      {/* Page Title */}
      <h1 style={{textAlign:"center", marginTop:"30px"}}>
        Our Rental Cars
      </h1>

      {/* Information about rental service */}
      <p style={{
        textAlign:"center",
        maxWidth:"800px",
        margin:"20px auto",
        lineHeight:"1.6",
        fontSize:"16px"
      }}>
        We offer a wide range of well-maintained rental cars to suit every journey.
        Whether you need a comfortable sedan for city travel, a spacious SUV for
        family trips, or a luxury car for special occasions, Sai Shubham Travels
        provides reliable vehicles at affordable prices. Our cars are regularly
        serviced to ensure safety, comfort, and a smooth driving experience.
      </p>

      {/* Car list */}
      <div
        style={{
          display:"flex",
          gap:"20px",
          justifyContent:"center",
          flexWrap:"wrap",
          marginTop:"30px"
        }}
      >
        {cars.map((car,index)=>(
          <CarCard
            key={index}
            name={car.name}
            company={car.company}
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
  )
}

export default Cars;