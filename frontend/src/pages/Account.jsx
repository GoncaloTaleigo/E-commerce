import React, { useState, useEffect } from 'react'
import axios from 'axios';


const Account = () => {
  const [userInfo, setUserInfo] = useState(null);




  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://ecommerce-backend.test/api/user", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setUserInfo(res.data))
      .catch(() => setUserInfo(null));
  }, []);






  return (
    <div className='account w-screen p-20'>
      <h2>My account</h2>


      <div className='flex gap-4'>
        <div className='flex-1 p-4 shadow border border-gray-300'>
          <ul>
            <li>My Account</li>
            <li>Orders</li>
            <li>Change password</li>
            <li>Logout</li>
          </ul>
        </div>
        <div className='flex-2 p-4 shadow border border-gray-300  '>
          <form action="">
            <div className='flex gap-5'>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">Name</label>
                <input value={userInfo?.name || ""} onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })} className='border border-gray-300' type="text" />
              </div>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">Email</label>
                <input value={userInfo?.email || ""} onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })} className='border border-gray-300' type="text" />
              </div>
            </div>

            <div className='flex flex-col'>
              <label htmlFor="">Address</label>
              <textarea className='border border-gray-300' name="" id=""></textarea>
            </div>

            <div className='flex gap-5'>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">Phone</label>
                <input className='border border-gray-300' type="text" />
              </div>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">City</label>
                <input className='border border-gray-300' type="text" />
              </div>
            </div>


            <div className='flex gap-5'>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">Zip</label>
                <input className='border border-gray-300' type="text" />
              </div>
              <div className='flex flex-col flex-1'>
                <label htmlFor="">State</label>
                <input className='border border-gray-300' type="text" />
              </div>
            </div>


            <input type="submit" value="Update" className='w-32 mt-2.5 bg-blue-400 text-white p-3 rounded-xl' />
          </form>
        </div>
      </div>
    </div>
  )
}

export default Account
