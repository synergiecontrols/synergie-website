import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SiteNavbar from './components/SiteNavbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Services from './pages/Services'
import Career from './pages/Career'
import Supply from './pages/Supply'
import OurTeam from './pages/OurTeam'
import IotSolution from './pages/Iotsolutions'
// product pages
import AutomationPlc from './pages/products/AutomationPLC'
import Drive from './pages/products/Drives'
import PowerPanel from './pages/products/PowerPanel'
import Project from './pages/Projects'

export default function App() {
  return (
    <>
      <SiteNavbar />
      <main className="container my-5 pb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ourteam" element={<OurTeam />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/supply" element={<Supply />} />
          <Route path="/iot-solution" element={<IotSolution />} />
          <Route path="/industrial-projects" element={< Project/>} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/automation-plc" element={<AutomationPlc />} />
          <Route path="/products/power-panel" element={<PowerPanel />} />
          <Route path="/products/drive" element={<Drive />} />
   
        </Routes>
      </main>
      <Footer />
    </>
  )
}
