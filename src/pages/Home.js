// src/pages/Home.js
import React, { useContext } from 'react';
import './Home.css';
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";   // ✅ استدعاء الهيرو

import headphoneImg from '../assets/headphone.jpg';
import phoneImg from '../assets/smartphone.jpg';
import mouseImg from '../assets/gamingmouse.jpg';
import laptopImg from '../assets/laptop.jpg';
import smartwatchImg from '../assets/smartwatch.jpg'; 
import mckeyboardImg from '../assets/mckeyboard.jpg';
import monitorImg from '../assets/4kmonitor.jpg';
import vrImg from '../assets/Vr.jpg';

const products = [
  { id: 1, name: "Wireless Headphones", price: 79.99, image: headphoneImg, rating: 4 },
  { id: 2, name: "Smartphone", price: 599.99, image: phoneImg, rating: 5 },
  { id: 3, name: "Gaming Mouse", price: 29.99, image: mouseImg, rating: 4 },
  { id: 4, name: "MacBook", price: 1599.99, image: laptopImg, rating: 5 },
  { id: 5, name: "Smart Watch", price: 199.99, image: smartwatchImg, rating: 4 },
  { id: 6, name: "Mechanical Keyboard", price: 89.99, image: mckeyboardImg, rating: 5 },
  { id: 7, name: "4K Monitor", price: 299.99, image: monitorImg, rating: 4 },
  { id: 8, name: "VR Headset", price: 399.99, image: vrImg, rating: 5 },
];

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* ✅ الهيرو في الأعلى */}
      <Hero />

      {/* المنتجات */}
      <section className="products container my-5">
        <h2 className="text-center mb-4">Top Products</h2>
        <div className="row">
          {/* المنتج الأول */}
          <div className="col-md-4">
            <div className="card">
             <img src={laptopImg} className="card-img-top" alt="Laptop" />
              <div className="card-body">
                <h5 className="card-title">Laptop</h5>
                <p className="card-text">$1200</p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
        <div className="container py-5">
          <h2 className="mb-4 text-center fw-bold">Featured Products</h2>
          <div className="row align-items-stretch">
            {products.map((product) => (
              <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
                <div className="home-card h-100 shadow-sm">
                  <img
                    src={product.image}
                    className="home-card-img img-fluid p-2"
                    alt={product.name}
                    style={{ height: '300px', objectFit: 'contain' }}
                  />
                  <div className="home-card-body text-center">
                    <h5 className="home-card-title">{product.name}</h5>
                    <p className="home-card-price fw-bold">${product.price.toFixed(2)}</p>
                    <p className="home-card-rating text-warning">{"★".repeat(product.rating)}</p>
                    <button
                      className="btn btn-dark w-100"
                      onClick={() => {
                        addToCart(product);
                        navigate("/cart");
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
