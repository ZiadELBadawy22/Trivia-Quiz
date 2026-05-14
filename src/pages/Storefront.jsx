import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Storefront = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // useEffect & API Integration Requirement
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) {
    return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;
  }

  return (
    <div>
      <h2 className="mb-4 fw-bold">Latest Products</h2>
      <div className="row g-4">
        {/* Mapping Requirement */}
        {products.map((product) => (
          <div className="col-12 col-md-4 col-lg-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Storefront;