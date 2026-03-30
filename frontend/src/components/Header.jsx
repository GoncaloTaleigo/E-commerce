import React from 'react'
import logo from "../assets/logo.png"
import person from "../assets/person.png"
import cart from "../assets/shopping-bag.png"

const Header = () => {
    return (
        <header>
            <div className='flex justify-center items-center bg-black font-sans font-medium h-12'>
                <p className='text-white'>Your fashion partner</p>
            </div>

            <nav className='flex items-center justify-between p-5'>
                <img src={logo} alt="Pure Wear Logo" />

                <div className='flex gap-2.5'>

                    <ul className='flex gap-3'>
                        <li>kids</li>
                        <li>men</li>
                        <li>mobile</li>
                        <li>woman</li>
                    </ul>


                    <button><img className='w-6 h-6 cursor-pointer' src={person} alt="Login" /></button>
                    <button><img className='w-6 h-6 cursor-pointer' src={cart} alt="Cart" /></button>

                </div>
            </nav>
        </header>
    )
}

export default Header
