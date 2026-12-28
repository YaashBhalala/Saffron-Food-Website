/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Add from './pages/Add/Add';
import List from './pages/List/List';
import Orders from './pages/Orders/Orders';
import Users from './pages/Users/Users';
import Admins from './pages/Admins/Admins';
import Reviews from './pages/Reviews/Reviews';
import Login from './components/AdminLogin/AdminLogin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { StoreContext } from './components/context/StoreContext';
import Home from './components/Home/Home';

const App = () => {
  // Retrieve the token from localStorage when the app starts
  const storedToken = localStorage.getItem('token');
  const [token, setToken] = useState(storedToken || ''); // Initialize token state

  const url = "http://localhost:4000";

  // Set up a flag for showing login modal, only true when user clicks the login button
  const [showLogin, setShowLogin] = useState(false);

  // Handle login by setting token in localStorage and in state
  const handleLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken); // Store token in localStorage
    setShowLogin(false); // Hide login after successful login
  };

  // Handle logout by clearing the token from localStorage and resetting state
  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token'); // Remove token from localStorage
    setShowLogin(false); // Show login popup after logout
  };

  return (
    <StoreContext.Provider value={{ token, setToken: handleLogin, url }}>
      <div>
        <ToastContainer />
        {/* Show login modal only when showLogin state is true */}
        {showLogin && <Login setShowLogin={setShowLogin} handleLogin={handleLogin} />}
        
        {/* Always show Navbar */}
        <Navbar setShowLogin={setShowLogin} handleLogout={handleLogout} />
        
        {/* Conditionally render Home */}
        {!token && <Home setShowLogin={setShowLogin} />} {/* Show Home only when not logged in */}

        <div className="app-content">
          {/* Show Sidebar and Routes only when logged in */}
          {token && <Sidebar />}
          {token && (
            <Routes>
              <Route path="/add" element={<Add url={url} />} />
              <Route path="/list" element={<List url={url} />} />
              <Route path="/orders" element={<Orders url={url} />} />
              <Route path="/Users" element={<Users url={url} />} />
              <Route path="/Admins" element={<Admins url={url} />} />
              <Route path="/Reviews" element={<Reviews url={url} />} />
            </Routes>
          )}
        </div>
      </div>
    </StoreContext.Provider>
  );
};

export default App;
