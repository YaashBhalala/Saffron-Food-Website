/* eslint-disable no-unused-vars */
// CookBestSection.jsx (React component)
import React, { useEffect, useRef } from 'react';
import './Explore.css'; 
import { assets } from '../../assets/assets';

const CookBestSection = () => {
  const aboutSectionRef = useRef(null);

  useEffect(() => {
    const aboutSection = aboutSectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about__in-view');
          } else {
            entry.target.classList.remove('about__in-view');
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => {
      if (aboutSection) {
        observer.unobserve(aboutSection);
      }
    };
  }, []);

  return (
    <section className="about section bd-container" id="about" ref={aboutSectionRef}>
      <div className="about__container bd-grid">
        <img src={assets.Tasty_food} alt="Tasty Food" className="about__img" />
        <div className="about__data">
          <span className="home-title">About us</span>
          <h2 className="section-title">We cook the best <br /> tasty food</h2>
          <p className="about__description">
            We cook the best food in the entire city, with excellent customer service, the best meals and at the best price, visit us.
          </p>
          <a href="#" className="button">
            Explore history
          </a>
        </div>
      </div>
    </section>
  );
};

export default CookBestSection;