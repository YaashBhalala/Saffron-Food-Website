/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import PlaceOrder from "./Pages/PlaceOrder/PlaceOrder";
import Footer from "./Components/Footer/Footer";
import Login from "./Components/Login/login"
import Cart from "./Pages/Cart/Cart";
import Payment from "./Pages/Payment/Payment";
import MyOrder from "./Pages/myorder/myOrder";
import Resetpass from "./Components/Resetpass/Resetpass"

const App = () => {

  const [showLogin,setShowLogin] = useState(false)
  
  return (
    <>
    {showLogin?<Login setShowLogin={setShowLogin}/>:<></>}
      <div className="app">
        <Navbar  setShowLogin={setShowLogin}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Resetpass" element={<Resetpass />} />          
          <Route path="/Cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/myOrder" element={<MyOrder/>}/>
          
          </Routes>
      </div>
      <Footer/>
    </>
  );
};

export default App;
