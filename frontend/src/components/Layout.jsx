import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
const Layout = () => {
    return (
        <div className='app-container'>
            <Header />
            <main className='content flex justify-center'>
                <Outlet />
            </main>
            <Footer />

        </div>
    )
}

export default Layout
