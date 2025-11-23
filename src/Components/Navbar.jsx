import React from 'react'
import logo from '../assets/MovieIcon.png'
import Watchlist from './Watchlist.jsx'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex border space-x-8 items-center pl-3 py-1'>
      <img src={logo} alt="Movie Logo" className="w-[50px] h-[25px]" />

      {/* <a href='/' className='text-blue-500 text-3xl' >Movie</a>
      <a href='./Watchlist' className='text-blue-500 text-3xl'>Watchlist</a>
      //This Is reloading for faster response we used Link */}

      <Link to='/' className='text-blue-500 text-2xl font-bold' >Movie</Link>
      <Link to='/Watchlist' className='text-blue-500 text-2xl font-bold'>Watchlist</Link>
    </div>
  )
}

export default Navbar