import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { CartContext } from '../context/CartContext';

const CartBadge = styled.span`
  background-color: #dc3545;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.6rem;
  font-size: 0.8rem;
  margin-left: 0.5rem;
`;

const Navbar = () => {
  const { totalItems } = useContext(CartContext);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <i className="bi bi-shop fs-3 me-2 text-primary"></i>
          
          TechStore
        </Link>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/products">All Products</Link></li>
            
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Categories
              </a>
              <ul className="dropdown-menu shadow border-0" aria-labelledby="navbarDropdown">
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <Link className="dropdown-item text-capitalize" to={`/products?category=${cat}`}>{cat}</Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <Link className="nav-link text-white fw-bold d-flex align-items-center" to="/cart">
              <i className="bi bi-cart3 fs-4"></i> {/* Cart Symbol */}
              <CartBadge>{totalItems}</CartBadge>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;