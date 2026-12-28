/* eslint-disable no-unused-vars */
import React from 'react'
import './Footer.css'
import {assets} from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img className="footer-logo-img" src={assets.logo} alt="" />
            <p>Deliciousness Delivered to Your Doorstep Fresh ingredients, exceptional service, and mouth-watering dishes all just a click away. Thank you for choosing ALLBlue for your dining needs!</p>
            <div className="footer-social-icon">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-right">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-center">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91-726-500-3148</li>
                <li>AllBlue@gmail.com</li>
            </ul>
        </div>
        </div>
        <hr />
        <p className="footer-copyright">Copyright 2024 © AllBlue.com -All Right Reserved.</p>
    </div>
  )
}

export default Footer
