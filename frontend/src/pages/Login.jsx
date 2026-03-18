import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';


const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("")
  const navigate = useNavigate();



  axios.defaults.withCredentials = true;


  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      // Step 1: Get CSRF cookie
      await axios.get("http://ecommerce-backend.test/sanctum/csrf-cookie");

      // Step 2: Login POST request
      const response = await axios.post(
        "http://ecommerce-backend.test/api/login",
        { email, password },
        { withCredentials: true }
      );


      console.log(response)

      if (!response.data) {
        throw new Error("Login failed");
      }

      console.log("Login success:", response.data);

      navigate("/account");

    } catch (error) {
      console.log(error)
       setErrorMessage("Login Failed")
    }
  };


  return (
    <div className='login p-4 shadow'>
      <h2 className='text-2xl mb-2'>Login</h2>

      <form onSubmit={handleLogin} className='flex flex-col gap-4'>
        <div className='flex flex-col'>
          <label htmlFor="">Email</label>
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='border border-gray-300' />
        </div>
        <div className='flex flex-col '>
          <label htmlFor="">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='border border-gray-300' />
        </div>


        <input className='bg-black text-white p-3 rounded-lg cursor-pointer' type="submit" value="Login" />

        <p>Don't have an account?<a href="">Register</a></p>
      </form>


      {errorMessage && <p>{errorMessage}</p>}

    </div>
  )
}

export default Login
