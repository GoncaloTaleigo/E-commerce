import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://ecommerce-backend.test/api/login",
        { email, password }
      );

      // Save token to localStorage
      localStorage.setItem("token", response.data.token);

      console.log("Login success:", response.data);

      navigate("/account"); // go to account page

    } catch (error) {
      console.error(error);
      if (error.response && error.response.data?.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Login failed");
      }
    }
  };

  return (
    <div className='login p-4 shadow'>
      <h2 className='text-2xl mb-2'>Login</h2>

      <form onSubmit={handleLogin} className='flex flex-col gap-4'>
        <div className='flex flex-col'>
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='border border-gray-300'
          />
        </div>

        <div className='flex flex-col'>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='border border-gray-300'
          />
        </div>

        <input
          className='bg-black text-white p-3 rounded-lg cursor-pointer'
          type="submit"
          value="Login"
        />

        <p>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </form>

      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default Login;