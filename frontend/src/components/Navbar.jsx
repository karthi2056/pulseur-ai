import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full bg-blue-600 text-white p-4 flex justify-between items-center'>
      <h1 className='text-xl font-bold'>Student Management</h1>
        <Link to="/dashboard" className='text-lg font-bold mt-4'>Dashboard</Link>
      <Link to="/about" className='mt-2'>About</Link>
      <Link to="/student" className='mt-2'>Students</Link>
      <Link to="/setting" className='mt-2'>Settings</Link>
      <Link to="/ai-assistant" className='mt-2'>AI Assistant</Link>
    </div>
  )
}

export default Navbar