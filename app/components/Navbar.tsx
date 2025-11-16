import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className='navbar m-2'>
        <Link to='/'>
        <p className='font-bold text-2xl text-gradient'>RESUMES</p>
        </Link>
        <Link to='/upload' className='primary-button w-fit'>
        Upload Resume
        </Link>
    </nav>
  )
}

export default Navbar