/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../assets/assets';

const ExploreMenu = ({ category, setCategory }) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true); // Trigger animation when section enters the view
        } else {
          setInView(false); // Reset animation when section leaves the view
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    const menuSection = document.getElementById('explore-menu');
    if (menuSection) observer.observe(menuSection);

    return () => {
      if (menuSection) observer.unobserve(menuSection);
    };
  }, []);

  return (
    <div className={`explore-menu ${inView ? 'in-view' : ''}`} id="explore-menu">
      <h1>Explore Our Menu</h1>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          return (
            <div
              onClick={() => setCategory((prev) => (prev === item.menu_name ? 'All' : item.menu_name))}
              key={index}
              className={`explore-menu-list-item ${inView ? 'in-view' : ''}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <img className={category === item.menu_name ? 'active' : ''} src={item.menu_image} alt="" />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
