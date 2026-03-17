import React from 'react'

const Login = () => {
  return (
    <div className='login p-4 shadow'>
      <h2 className='text-2xl mb-2'>Login</h2>

      <form action="" className='flex flex-col gap-4'>
        <div className='flex flex-col'>
          <label htmlFor="">Email</label>
          <input type="text" className='border border-gray-300' />
        </div>
        <div className='flex flex-col '>
          <label htmlFor="">Password</label>
          <input type="text"  className='border border-gray-300'/>
        </div>


        <input className='bg-black text-white p-3 rounded-lg cursor-pointer' type="submit" value="Login" />

        <p>Don't have an account?<a href="">Register</a></p>
      </form>


    </div>
  )
}

export default Login
