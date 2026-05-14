import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <div className="mb-3">
          <i className="bi bi-shop fs-4 me-2"></i>
          <span className="fw-bold fs-5">TechStore</span>
        </div>
        <p className="text-secondary mb-0">
          © {new Date().getFullYear()} TechStore Project. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;