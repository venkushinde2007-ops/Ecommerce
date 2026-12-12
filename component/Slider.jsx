import { useState } from "react";
import "./Slider.css";
import Carr1 from '../assets/Carr1.png'
import Carr2 from '../assets/Carr2.png'


function Slider() {

  const images = [
    Carr1,Carr2
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  return (
    <div className="slider">

      <button className="prev" onClick={prevSlide}>❮</button>

      <img src={images[current]} alt="car" className="slide-img" />

      <button className="next" onClick={nextSlide}>❯</button>

    </div>
  );
}

export default Slider;