/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import './Offer.css';
import { assets } from '../../assets/assets';

const OfferingSection = () => {
  
  useEffect(() => {
    // Query the services section and all the individual service boxes
    const servicesSection = document.querySelector('.services');
    const serviceItems = document.querySelectorAll('.service');
    
    // Intersection Observer for the services section
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('services__in-view');
          } else {
            entry.target.classList.remove('services__in-view');
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is in view
    );

    if (servicesSection) {
      observer.observe(servicesSection);
    }

    // Intersection Observer for individual service boxes
    const serviceObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('service__in-view');
          } else {
            entry.target.classList.remove('service__in-view');
          }
        });
      },
      { threshold: 0.5 }
    );

    serviceItems.forEach(item => {
      serviceObserver.observe(item);
    });

    return () => {
      if (servicesSection) {
        observer.unobserve(servicesSection);
      }
      serviceItems.forEach(item => {
        serviceObserver.unobserve(item);
      });
    };
  }, []);

  return (
    <section className="offering">
      <h3>Offering</h3>
      <h2>Our amazing services</h2>
      <div className="services">
        <div className="service">
          <img src={assets.dish_icon} alt="Excellent Food" />
          <h3>Excellent food</h3>
          <p>We serve the best and delicious food with the best and delicious food & many more.</p>
        </div>
        <div className="service">
          <img src={assets.fastfood_icon} alt="Fast Food" />
          <h3>Fast food</h3>
          <p>We serve the best and delicious food with the best and delicious food & many more.</p>
        </div>
        <div className="service">
          <img src={assets.fastdelivery_icon} alt="Delivery" />
          <h3>Delivery</h3>
          <p>We serve the best and delicious food with the best and delicious food & many more.</p>
        </div>
      </div>
    </section>
  );
};

export default OfferingSection;
