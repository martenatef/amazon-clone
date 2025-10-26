import React, { useContext, useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../Context/CartContext';
import './Header.css';
import CartDropdown from "../components/CartDropdown"; // لو في components

const Header = () => {
  const { cart } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);

  return (
    <header className="header d-flex justify-content-between align-items-center px-4 py-2 position-relative">
      <h2 className="logo">Amazon By Marten Atef</h2>

      <input
        type="text"
        className="search-bar form-control mx-3"
        placeholder="Search products..."
      />

      <div
        className="cart position-relative"
        onClick={() => setShowCart(!showCart)}
        style={{ cursor: 'pointer' }}
      >
        <FaShoppingCart size={24} />
        <span className="cart-count">{cart.length}</span>

        {showCart && <CartDropdown />}
      </div>
    </header>
  );
};

export default Header;
