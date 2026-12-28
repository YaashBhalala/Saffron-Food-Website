/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from 'react';
import './Sidebar.css';
import { assets } from '../../assets/assets';
import { NavLink } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext'; // Adjust the path

const Sidebar = () => {
  const { token } = useContext(StoreContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (token) {
      // Set sidebar visible if token exists
      setIsVisible(true);
    } else {
      // Set sidebar invisible if no token
      setIsVisible(false);
    }
  }, [token]);

  return (
    <div className={`sidebar ${isVisible ? 'sidebar-visible' : ''}`}>
      <div className="sidebar-options">
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to="/list" className="sidebar-option">
          <img src={assets.list_icon} alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to="/orders" className="sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Orders</p>
        </NavLink>
        <NavLink to="/Users" className="sidebar-option">
          <img src={assets.user_icon} alt="" />
          <p>Users</p>
        </NavLink>
        <NavLink to="/Admins" className="sidebar-option">
          <img src={assets.user_icon} alt="" />
          <p>Admins</p>
        </NavLink>
        <NavLink to="/Reviews" className="sidebar-option">
          <img src={assets.review_icon} alt="" />
          <p>reviews</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
