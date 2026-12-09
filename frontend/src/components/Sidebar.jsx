
import React from 'react'
import { Link } from 'react-router-dom'
 
const Sidebar = () => {
  return (
    <div className="w-60 bg-gray-200 p-5 flex flex-col min-h-screen">

      <Link
        to="/login"
        className="text-2xl font-bold mt-4 mb-6 hover:text-blue-600"
      >
        Login
      </Link>

      <p className="text-xl font-bold mt-4 mb-6">
        Menu
      </p>

      <Link to="/dashboard" className="mt-3 hover:text-blue-600 hover:font-semibold">
        Dashboard
      </Link>

      <Link to="/about" className="mt-3 hover:text-blue-600 hover:font-semibold">
        About
      </Link>

      <Link to="/students" className="mt-3 hover:text-blue-600 hover:font-semibold">
        Students
      </Link>

      <Link to="/help" className="mt-3 hover:text-blue-600 hover:font-semibold">
        Help
      </Link>

      <Link to="/setting" className="mt-3 hover:text-blue-600 hover:font-semibold">
        Settings
      </Link>

      <Link to="/crash" className="mt-3 hover:text-red-600 hover:font-semibold">
        Crash Test
      </Link>
      <Link to="/ai-assistant">AI Assistant</Link>

    </div>
  )
}

export default Sidebar
