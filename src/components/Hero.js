// src/components/Hero.js
import React from "react";
import Slider from "react-slick";
import "./Hero.css";

import rogImg from "../assets/Rog.jpg";
import phoneImg from "../assets/smartphone.jpg";
import mckeyboardImg from "../assets/mckeyboard.jpg";
import iphonebnImg from "../assets/iPhone16ban.jpg";

function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <div className="hero-slider">
      <Slider {...settings}>
        <div>
          <img src={rogImg} alt="Laptop" />
        </div>
        <div>
          <img src={iphonebnImg} alt="Iphone 16" />
        </div>
        <div>
          <img
            src={mckeyboardImg} alt="keyboard" />
        </div>
      </Slider>
    </div>
  );
}

export default Hero;
