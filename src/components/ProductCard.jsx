import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Hide message after 2 seconds
  };

  return (
    <div className="card h-100 border-0 shadow-sm product-card-fx">
      <div className="p-4 bg-white rounded-top" style={{ height: '250px' }}>
        <img 
          src={product.image} 
          className="card-img-top w-100 h-100" 
          style={{ objectFit: 'contain' }} 
          alt={product.title} 
        />
      </div>
      <div className="card-body d-flex flex-column bg-light border-top">
        <h6 className="card-title text-truncate mb-3" title={product.title}>{product.title}</h6>
        <div className="d-flex justify-content-between align-items-center mb-3 mt-auto">
          <span className="fw-bold fs-5 text-dark">${product.price.toFixed(2)}</span>
          <span className="badge bg-secondary text-capitalize">{product.category}</span>
        </div>
        
        <button 
          className={`btn w-100 fw-bold transition-all ${added ? 'btn-success' : 'btn-primary'}`}
          onClick={handleAdd}
          disabled={added}
        >
          {added ? (
            <><i className="bi bi-check-circle-fill me-2"></i>Added</>
          ) : (
            'Add to Cart'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;