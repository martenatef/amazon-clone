// src/components/CartDropdown.js
import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";

const CartDropdown = () => {
  const { cart } = useContext(CartContext);

  return (
    <div
      className="cart-dropdown card shadow p-3"
      style={{
        position: "absolute",
        top: "60px", // بدل 100% علشان يظهر تحت الأيقونة بمسافة
        right: "10px", // تبعده شويه من اليمين
        width: "320px",
        maxHeight: "400px",
        overflowY: "auto",
        zIndex: 1050,
        borderRadius: "8px",
        backgroundColor: "#fff",
      }}
    >
      <h5 className="mb-3">🛒 Your Cart</h5>
      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="mb-2 border-bottom pb-2">
            <strong>{item.name}</strong><br />
            <span className="text-muted">Quantity: {item.quantity || 1}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default CartDropdown;
