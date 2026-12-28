/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import './Header.css';
import { assets } from '../../assets/assets';

const Header = () => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    // Scroll to the top when the page is loaded or refreshed
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true); // Trigger animation when header enters the view
        } else {
          setInView(false); // Reset animation when header leaves the view
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    const headerSection = document.getElementById('header');
    if (headerSection) observer.observe(headerSection);

    return () => {
      if (headerSection) observer.unobserve(headerSection);
    };
  }, []); // Empty dependency array ensures this runs only once when component mounts

  return (
    <div className={`header ${inView ? 'in-view' : ''}`} id="header">
      <div className="header-content">
        <div className="header-text">
          <h1 className="header-title">All Blue Food</h1>
          <h2 className="header-description">
            Handcrafted Dishes Inspired by Tradition, Perfected with Passion.
          </h2>
          <a href="#explore-menu" className="view-menu-button">View Menu</a>
        </div>
        <div className="header-image-container">
          <img
            src={assets.header_img}
            alt="Delicious Food"
            className={`header-image ${inView ? 'in-view' : ''}`}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
