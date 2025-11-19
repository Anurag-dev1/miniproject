import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-custom text-center">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Monastery360. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
