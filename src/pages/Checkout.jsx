import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { cart, setCart } = useContext(CartContext);
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });
  const [orderComplete, setOrderComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // The POST Request: Sending order data to a mock server
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({
          title: 'New E-commerce Order',
          customer: formData,
          items: cart,
          totalAmount: total,
          userId: 1, 
        }),
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const data = await response.json();
      console.log("Order successfully posted to server:", data);
      
      // Clear the cart globally and show success screen
      if (setCart) setCart([]); 
      setOrderComplete(true);

    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Failed to process order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="alert alert-success text-center shadow-sm border-0 py-5 mt-5">
        <h2 className="fw-bold mb-3">Order Confirmed!</h2>
        <p className="fs-5">Thank you, {formData.name}. Your order has been placed successfully.</p>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm border-0 p-4">
          <h3 className="mb-4">Checkout Details</h3>
          <p className="fw-bold text-muted mb-4">Total Amount to Pay: ${total.toFixed(2)}</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
              <input 
                type="text" 
                className="form-control" 
                id="name" 
                name="name" 
                placeholder="John Doe"
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
              <label htmlFor="name">Full Name</label>
            </div>

            <div className="form-floating mb-3">
              <input 
                type="email" 
                className="form-control" 
                id="email" 
                name="email" 
                placeholder="name@example.com"
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
              <label htmlFor="email">Email address</label>
            </div>

            <div className="form-floating mb-4">
              <textarea 
                className="form-control" 
                id="address" 
                name="address" 
                placeholder="123 Main St"
                style={{ height: '100px' }}
                value={formData.address} 
                onChange={handleChange} 
                required 
              ></textarea>
              <label htmlFor="address">Shipping Address</label>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100 py-3 fw-bold"
              disabled={isSubmitting || cart.length === 0}
            >
              {isSubmitting ? 'Processing...' : 'Confirm Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;