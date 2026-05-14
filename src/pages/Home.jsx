import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [hotSales, setHotSales] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    // Fetch different limited datasets to simulate Hot Sales and New Arrivals
    fetch('https://fakestoreapi.com/products?limit=5')
      .then(res => res.json())
      .then(data => setHotSales(data));

    fetch('https://fakestoreapi.com/products?sort=desc&limit=5')
      .then(res => res.json())
      .then(data => setNewArrivals(data));
  }, []);

  return (
    <div>
      {/* Bubble Banner */}
      <div className="bubble-banner mb-5">
        <h1 className="display-4 fw-bold mb-3">Summer Tech Sale</h1>
        <p className="fs-4 mb-0">Up to 40% off premium electronics and gear.</p>
      </div>

      {/* Hot Sales Carousel */}
      <div className="mb-5">
        <h3 className="fw-bold mb-4 border-start border-primary border-4 ps-3">🔥 Hot Sales</h3>
        <div className="product-carousel pb-3">
          {hotSales.map(product => (
            <div className="carousel-item-wrapper" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* New Arrivals Carousel */}
      <div className="mb-5">
        <h3 className="fw-bold mb-4 border-start border-success border-4 ps-3">✨ New Arrivals</h3>
        <div className="product-carousel pb-3">
          {newArrivals.map(product => (
            <div className="carousel-item-wrapper" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;