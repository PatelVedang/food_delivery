import React from 'react';
import './FooterCss.css'; 
const Footer = () => {
  return (
    <footer className="footer" id='footer'>
      <div className="footer-column">
        <h1 className="footer-brand">Tomato.</h1>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>
      <div className="footer-column">
        <h2>COMPANY</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About us</a></li>
          <li><a href="#delivery">Delivery</a></li>
          <li><a href="#privacy">Privacy policy</a></li>
        </ul>
      </div>
      <div className="footer-column">
        <h2>GET IN TOUCH</h2>
        <p>+1-212-456-7890</p>
        <p><a  style={{color:"white"}} href="mailto:contact@tomato.com">contact@tomato.com</a></p>
      </div>
    </footer>
  );
};

export default Footer;
