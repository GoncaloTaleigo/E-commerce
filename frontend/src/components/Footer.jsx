import React from 'react'
import logoLight from "../assets/logo-light.png"
import money from "../assets/money.png"
import delivery from "../assets/delivery.png"
import card from "../assets/credit-card.png"

const Footer = () => {
    return (
        <footer className='text-white'>
            <div className='flex justify-between p-10'>
                <div className='flex-1'>
                    <img src={logoLight} alt="Pure Wear Logo" />
                    <p>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit
                    </p>
                </div>

                <div className='flex-1'>
                    <h2 className='text-2xl'>Categories</h2>
                    <ul className='font'>
                        <li>Kids</li>
                        <li>Woman</li>
                        <li>Men</li>
                    </ul>
                </div>

                <div className='flex-1'>

                    <h2 className='text-2xl'>Quick Links</h2>
                    <ul className=''>
                        <li>Login</li>
                        <li>Register</li>

                    </ul>


                </div>

                <div className='flex-1'>

                    <h2 className='text-2xl'>Get in touch</h2>

                    <p>+91-95XXXXXXX</p>
                    <p>info@example.com</p>
                </div>

            </div>
            <div className='flex border-t-2 border-b-2 border-gray-400 p-8'>
                
                <div className='flex flex-1 justify-center gap-2'>
                    <img className='size-6' src={delivery} alt="" />
                    <p>Free Delivery</p>
                </div>
                <div className='flex flex-1 justify-center gap-2'>
                    <img className='size-6' src={money} alt="" />
                    <p>Money Back Guarntee</p>
                </div>
                <div className='flex flex-1 justify-center gap-2'>
                    <img className='size-6' src={card} alt="" />
                    <p>Secure Payment</p>
                </div>


            </div>
            <div className='flex justify-center p-8'>
                <p>© 2026 All Right Reserved</p>
            </div>
        </footer>
    )
}

export default Footer
