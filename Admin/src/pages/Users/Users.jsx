/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import './Users.css'
import axios from "axios"
import { toast } from "react-toastify" 
const Users = ({url}) => {
 
  const [user,setUsers] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/user/listUser`);
    console.log(response.data);
    if (response.data.success) {
      setUsers(response.data.data);
    }
    else
    {
      toast.error("Error")
    }
  }
  const removeUser = async(userId) =>{
    const response = await axios.post(`${url}/api/user/remove`,{id:userId})
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message)
     }
     else{
      toast.error("Error")
     }
  }
  useEffect(()=>{
    fetchList();
  },[])

  return (
    <div className='list add flex-col'>
      <p>All Users List is Here</p>
      <div className="list-table">
        <div className="list-table-format title">
          
          <b>Name</b>
          <b>Email</b>
          <b>Remove</b>
          </div>
        {user.map((user,index)=>{
          return(
            <div key={index} className='list-table-format'>
              <p>{user.name}</p>
              <p>{user.email}</p>
              <p  onClick={()=>removeUser(user._id)} className='cursor'>x</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Users
