import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

export const Header: React.FC = () => {
  const totalItems = useCartStore(state => state.getTotalItems());

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>E-Commerce Store</h1>
        </Link>
        <nav>
          <Link to="/">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
};
