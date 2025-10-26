import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { motion } from "framer-motion";
import "../components/CartPage.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold">Your Shopping Cart 🛒</h2>

      {cart.length === 0 ? (
        <motion.div
          className="empty-cart text-center p-4 rounded"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
            alt="Empty Cart"
            className="empty-cart-img mb-3"
            style={{ width: "150px", height: "150px" }}
          />
          <h5>Your cart is empty.</h5>
        </motion.div>
      ) : (
        <div className="row justify-content-center">
          {cart.map((item, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="card cart-card h-100 shadow-sm">
                <img
                  src={item.image || "https://via.placeholder.com/300"}
                  className="card-img-top p-3"
                  alt={item.name}
                  style={{
                    height: "220px",
                    objectFit: "contain",
                    borderRadius: "1rem",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text text-muted small">
                    {item.description || "No description available"}
                  </p>

                  {/* ⭐⭐⭐⭐⭐ Rating */}
                  <div className="mb-2">
                    {Array(item.rating || 4)
                      .fill()
                      .map((_, i) => (
                        <span key={i} className="text-warning">★</span>
                      ))}
                    {Array(5 - (item.rating || 4))
                      .fill()
                      .map((_, i) => (
                        <span key={i} className="text-muted">★</span>
                      ))}
                  </div>

                  {/* السعر */}
                  <div className="fw-bold mb-3">{item.price} $</div>

                  {/* زرار الحذف */}
                  <button
                    className="btn btn-outline-danger mt-auto"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove ❌
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
