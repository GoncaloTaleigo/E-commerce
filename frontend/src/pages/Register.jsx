import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("")
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault()
    try {

      await axios.get("http://ecommerce-backend.test/sanctum/csrf-cookie");


      const response = await axios.post(
        "http://ecommerce-backend.test/api/register",
        { name, email, password },
        { withCredentials: true }
      );


      console.log(response)

      if (!response.data) {
        throw new Error("Register failed");
      }

      console.log("Register success:", response.data);

      navigate("/account");

    } catch (error) {
      console.log(error)
      setErrorMessage("Register Failed")
    }
  }



  return (
    <div className=' p-4 shadow'>
      <h2 className='text-2xl mb-2'>Register</h2>

      <form onSubmit={handleRegister} className='flex flex-col gap-4'>
        <div className='flex flex-col'>
          <label htmlFor="">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className='border border-gray-300' />
        </div>
        <div className='flex flex-col'>
          <label htmlFor="">Email</label>
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='border border-gray-300' />
        </div>
        <div className='flex flex-col '>
          <label htmlFor="">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='border border-gray-300' />
        </div>


        <input className='bg-black text-white p-3 rounded-lg cursor-pointer' type="submit" value="Register" />

        <p>Already have an account?<a href="">Login</a></p>
      </form>

      {errorMessage && <p>{errorMessage}</p>}


    </div>
  )
}

export default Register
