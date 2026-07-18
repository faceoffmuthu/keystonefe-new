import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import Aboutpage from './pages/Aboutpage'
import Servicepage from './pages/Servicepage'
import ServiceDetailsPage from './pages/ServiceDetailsPage'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/services" element={<Servicepage />} />
        <Route path="/services/:id" element={<ServiceDetailsPage />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App