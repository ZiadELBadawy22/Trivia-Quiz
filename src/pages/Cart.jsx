import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-cart-x display-1 text-muted mb-3 d-block"></i>
        <h3>Your cart is empty.</h3>
        <Link to="/products" className="btn btn-primary mt-3 px-4 rounded-pill">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <h2 className="fw-bold mb-4">Shopping Cart</h2>
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
         <ul className="list-group list-group-flush">
            {cart.map((item) => (
              <li className="list-group-item p-4" key={item.id}>
                <div className="row align-items-center">
                  
                  {/* Column 1: Product Info (Fixed Width) */}
                  <div className="col-12 col-md-5 d-flex align-items-center mb-3 mb-md-0">
                    <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} className="me-3" />
                    <span className="text-truncate fw-semibold" title={item.title}>{item.title}</span>
                  </div>
                  
                  {/* Column 2: Quantity Controls (Centered) */}
                  <div className="col-6 col-md-4 d-flex justify-content-md-center">
                    <div className="d-flex align-items-center bg-light rounded-pill px-2 py-1 border">
                      <button className="btn btn-sm text-dark" onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity === 1}>
                        <i className="bi bi-dash-lg"></i>
                      </button>
                      <span className="fw-bold" style={{ minWidth: '40px', textAlign: 'center' }}>{item.quantity}</span>
                      <button className="btn btn-sm text-dark" onClick={() => updateQuantity(item.id, 1)}>
                        <i className="bi bi-plus-lg"></i>
                      </button>
                    </div>
                  </div>

                  {/* Column 3: Price and Bin (Right Aligned) */}
                  <div className="col-6 col-md-3 d-flex align-items-center justify-content-end mt-3 mt-md-0">
                    <span className="fw-bold fs-5 me-3">${(item.price * item.quantity).toFixed(2)}</span>
                    <button className="btn btn-danger btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px', flexShrink: 0 }} onClick={() => removeFromCart(item.id)} title="Remove item">
                      <i className="bi bi-trash fs-6"></i>
                    </button>
                  </div>
                  
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card shadow-sm border-0 rounded-4 bg-white position-sticky top-0" style={{ marginTop: '70px' }}>
          <div className="card-body p-4">
            <h4 className="fw-bold border-bottom pb-3 mb-4">Order Summary</h4>
            <div className="d-flex justify-content-between mb-3 text-muted">
              <span>Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-4 mt-3">
              <span className="fs-5 fw-bold">Total:</span>
              <span className="fs-4 fw-bold text-primary">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;