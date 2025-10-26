// src/components/CartViewer.js
import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";

const CartViewer = () => {
  const { cart } = useContext(CartContext);

  return (
    <div className="p-3 bg-light mt-3">

      <h5>Your Cart:</h5>
      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price.toFixed(2)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartViewer;
