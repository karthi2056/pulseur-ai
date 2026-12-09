import React from 'react'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Login from "./pages/Login";
import DashBoard from './pages/DashBoard'
import About from './components/About'
import Student from './components/Students'
import Setting from './components/Setting'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from "./pages/Register";
import { Routes, Route } from 'react-router-dom'
import AIChat from './pages/AIChat';
const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-6">

          <ErrorBoundary>
            <Routes>
               <Route path="/login" element={<Login />} />
               <Route path="/register" element={<Register />} />
              <Route
                path="/"
                element={<DashBoard />}
              />
              <Route
                path="/dashboard"
                element={<DashBoard />}
              />
              <Route path="/ai-assistant" element={<AIChat />} />
              <Route
                path="/about"
                element={<About />}
              />
              <Route
                path="/students"
                element={<Student />}
              />
              <Route
                path="/help"
                element={
                  <div>
                    <h1 className="text-2xl font-bold">
                      Help
                    </h1>
                    <p className="mt-2">
                      Welcome to Student Management System.
                    </p>
                  </div>
                }
              />
              <Route
                path="/setting"
                element={<Setting />}
              />
              <Route
                path="/crash"
                element={<Crash />}
              />
              <Route
                path="*"
                element={
                  <div>
                    <h1 className="text-2xl font-bold text-red-500">
                      404 - Page Not Found
                    </h1>
                  </div>
                }
              />

            </Routes>
          </ErrorBoundary>

        </div>
      </div>
      <Footer />

    </div>
  )
}

export default App