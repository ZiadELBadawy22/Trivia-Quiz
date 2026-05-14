import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Storefront from './pages/Storefront';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

const App = () => {
  return (
    <Router>
      {/* Global Navigation */}
      <Navbar />
      
      {/* Main Content Area: Flex-grow keeps footer at the bottom */}
      <div className="main-content container py-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Storefront />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>

      {/* Global Footer */}
      <Footer />
    </Router>
  );
};

export default App;