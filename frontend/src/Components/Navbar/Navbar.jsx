/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useState, useContext } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Navbar = ({ setShowLogin, isLoginPopupOpen }) => {
    const [menu, setMenu] = useState("home");
    const [showOtpPopup, setShowOtpPopup] = useState(false);  // Manage OTP popup visibility
    const [otp, setOtp] = useState(Array(6).fill(''));  // OTP state
    const [email, setEmail] = useState(localStorage.getItem("email"));  // Store email to send OTP to
    const [resetToken, setResetToken] = useState(""); // For the reset token used to verify OTP
    const navigate = useNavigate();

    const { getTotalCartAmount, token, setToken, clearCart } = useContext(StoreContext);

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        clearCart();
        navigate("/");
    };

    const handleOtpChange = (index, value) => {
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
    };

    const handleOtpSubmit = async (event) => {
        event.preventDefault();
        const otpString = otp.join('');
        try {
            const response = await axios.post('/api/user/verifyotp', {
                email: email,
                otp: otpString,
            });

            if (response.data.success) {
                alert("OTP Verified successfully!");
                setShowOtpPopup(false);
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error('Error verifying OTP:', error);
            alert("An error occurred while verifying OTP.");
        }
    };

    const handleSendOtp = async () => {
        try {
            const response = await axios.post('/api/user/sendotp', { email: email });
            if (response.data.success) {
                setResetToken(response.data.resetToken);
                setShowOtpPopup(true); // Show OTP popup after sending OTP
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error('Error sending OTP:', error);
            alert("An error occurred while sending OTP.");
        }
    };

    return (
        <nav className={`navbar ${isLoginPopupOpen ? 'navbar-popup-open' : ''}`}>
            <Link to='/'><img src={assets.logo} alt="" className="logo" /></Link>
            <ul className="navbar-menu">
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
                <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>menu</a>
                <a href='#app' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</a>
                <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>contact us</a>
            </ul>
            <div className="navbar-Right">
                <div className="navbar-search-icon">
                    <Link to='/cart'> <img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {!token ? (
                    <button onClick={() => setShowLogin(true)}>Sign in</button>
                ) : (
                    <div className='navbar-profile'>
                        <img src={assets.profile_icon} alt="" />
                        <ul className="nav-profile-dropdown">
                            <li><img src={assets.profile_icon} alt="" /><p>{localStorage.getItem("name")}</p></li>
                            <hr />
                            <li onClick={() => navigate('/myOrder')}><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                            <hr />
                            <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>logout</p></li>
                        </ul>
                    </div>
                )}
            </div>

            {/* OTP Verification Popup */}
            {showOtpPopup && (
                <div className="otp-popup">
                    <div className="otp-popup-container">
                        <div className="otp-title">
                            <h2>Enter OTP</h2>
                            <img onClick={() => setShowOtpPopup(false)} src={assets.cross_icon} alt="close" className="close-icon" />
                        </div>
                        <form onSubmit={handleOtpSubmit}>
                            <div className="otp-inputs">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onFocus={(e) => e.target.select()}
                                        maxLength={1}
                                    />
                                ))}
                            </div>
                            <button type="submit">Verify OTP</button>
                        </form>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
