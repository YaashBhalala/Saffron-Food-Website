/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../context/StoreContext'
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react'

const Navbar = ({ setShowLogin}) => {
  const { token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  }
  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} alt="" className='logo' /></Link>

    <div className="navbar-Right">
    </div>
                {!token?<button className='button' onClick={() => setShowLogin(true)}>Sign in</button>
                :<div className='navbar-profile'>
                  <img src={assets.profile_icon} alt="" />
                  <ul className="nav-profile-dropdown">
                    <li><img src={assets.profile_icon} alt="" /><p>admin</p></li>
                      <hr/>
                      <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>logout</p></li>
                  </ul>
                  </div>}          
</div>
 )
}

export default Navbar
