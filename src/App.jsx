
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './componant/Header'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

import Swal from 'sweetalert2'

export const LuminaToast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  background: '#FAF7F2',
  color: '#4A3427',
  iconColor: '#A8864E',
  customClass: {
    popup: 'border border-[#D2B99C] rounded-xl shadow-lg px-4 py-3',
    title: 'text-sm font-medium tracking-wide',
    timerProgressBar: 'bg-[#D2B99C]',
  },
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer
    toast.onmouseleave = Swal.resumeTimer
  }
})

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}
