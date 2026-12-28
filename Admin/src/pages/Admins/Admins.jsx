/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import './Admins.css'
import axios from "axios"
import { toast } from "react-toastify" 
const Admins = ({url}) => {
 
  const [admin,setAdmins] = useState([]);

  const fetchAdminList = async () => {
    const response = await axios.get(`${url}/api/admin/listAdmin`);
    console.log(response.data);
    if (response.data.success) {
      setAdmins(response.data.data);
    }
    else
    {
      toast.error("Error")
    }
  }
  const removeAdmin = async(adminId) =>{
    const response = await axios.post(`${url}/api/admin/removeAdmin`,{id:adminId})
    await fetchAdminList();
    if (response.data.success) {
      toast.success(response.data.message)
     }
     else{
      toast.error("Error")
     }
  }
  useEffect(()=>{
    fetchAdminList();
  },[])

  return (
    <div className='list add flex-col'>
      <p>All Admin List is Here</p>
      <div className="list-table">
        <div className="list-table-format title">
          
          <b>Name</b>
          <b>Email</b>
          <b>Remove</b>
          </div>
        {admin.map((admin,index)=>{
          return(
            <div key={index} className='list-table-format'>
              <p>{admin.name}</p>
              <p>{admin.email}</p>
              <p  onClick={()=>removeAdmin(admin._id)} className='cursor'>x</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Admins
