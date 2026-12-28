/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
import React from 'react'
import './AdminLogin.css'
import {assets} from '../../assets/assets'
import { useEffect,useState,useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import axios from "axios"

const login = ({setShowLogin}) => {
  const {url,setToken} = useContext(StoreContext)
  const [currState,setCurrState] = useState("Login")
  const [data,setData] = useState({
    name:"",
    email:"",
    password:""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }
  // you can see the data store in inspect console
  useEffect(()=>{
    console.log(data);
  },[data])

  const onLogin = async (event) => {
    event.preventDefault()
    let newUrl = url; 
    if (currState==="Login") {
      newUrl +="/api/admin/loginAdmin"
    }
    else{
      newUrl +="/api/admin/registerAdmin"
    }
    
    const response = await axios.post(newUrl,data);

    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token",response.data.token);
      localStorage.setItem("name",response.data.name);
      localStorage.setItem("id",response.data.id);
      setShowLogin(false)
    }
    else{
      alert(response.data.message)
    }
  }
      return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-title">
          <h2>{currState}</h2>
          <img  onClick={()=>setShowLogin(false)}src={assets.cross_icon} alt="" />
        </div>
        <div className="login-input">
          {currState==="Login"?<></>:<input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='YourName' required />}
                    <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email' required />
          <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Password' required />
        </div>
        <button type='submit'>{currState==="Sign Up"?"create account":"Login"}</button>
        <div className="login-condition">
          <input type="checkbox" required/>
          <p>By Continuing , i agree to the terms of use & privacy policy.</p>
          </div>
          {currState==="Login"
          ?<p>Create a new Account? <span onClick={()=>setCurrState("Sign Up")}>Click Here</span></p>
          :<p>Already have an Account? <span onClick={()=>setCurrState("Login")}>Login Here</span></p>} 
         </form>
    </div>
  )
}

export default login
