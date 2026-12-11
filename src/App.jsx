
import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './componant/Header'
import Hero from './componant/Hero'
import Products from './componant/Products'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

import Swal from 'sweetalert2';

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
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});

export default function App() {

  const bottomTickerItems = [
    "YOUR SKIN DESERVES THE BEST",
    "A RITUAL OF EVERYDAY CARE",
    "DISCOVER YOUR NATURAL GLOW",
    "BEAUTY BEGINS WITH CARE",
    "NOURISH YOUR DAILY ROUTINE",
  ];



  const [activeTab, setActiveTab] = useState("All Products");

  const Buttons = [

    "Cleansers",
    "Serums",
    "Moisturizers",
    "Sunscreen",
  ];

  const Product = {
    "All Products": [
      {
        id: 1,
        name: "Hydrating Face Serum",
        price: "$28",
        image: "/images/eight.webp",
        description: "A lightweight serum for your daily skincare routine."
      },
      {
        id: 2,
        name: "Gentle Facial Cleanser",
        price: "$22",
        image: "/images/eight.webp",
        description: "A gentle cleanser for everyday facial cleansing."
      },
      {
        id: 3,
        name: "Daily Moisturizing Cream",
        price: "$32",
        image: "/images/eight.webp",
        description: "A rich daily moisturizer for a comfortable skin feel."
      },
      {
        id: 4,
        name: "Daily Sun Protection",
        price: "$26",
        image: "/images/eight.webp",
        description: "A sunscreen essential for your daytime routine."
      },
    ],

    "Cleansers": [
      {
        id: 5,
        name: "Gentle Facial Cleanser",
        price: "$22",
        image: "/images/eight.webp",
        description: "A gentle cleanser for everyday facial cleansing."
      },
      {
        id: 6,
        name: "Refreshing Gel Wash",
        price: "$24",
        image: "/images/eight.webp",
        description: "A refreshing gel cleanser for your daily routine."
      },
      {
        id: 7,
        name: "Creamy Face Wash",
        price: "$25",
        image: "/images/eight.webp",
        description: "A creamy facial cleanser."
      },
      {
        id: 8,
        name: "Daily Cleansing Foam",
        price: "$20",
        image: "/images/eight.webp",
        description: "A foaming cleanser for everyday use."
      },
    ],

    "Serums": [
      {
        id: 9,
        name: "Hydrating Face Serum",
        price: "$28",
        image: "/images/eight.webp",
        description: "A lightweight serum for your daily skincare routine."
      },
      {
        id: 10,
        name: "Vitamin C Serum",
        price: "$35",
        image: "/images/eight.webp",
        description: "A serum to add to your morning skincare routine."
      },
      {
        id: 11,
        name: "Niacinamide Serum",
        price: "$30",
        image: "/images/eight.webp",
        description: "A lightweight serum for everyday skincare."
      },
      {
        id: 12,
        name: "Hyaluronic Acid Serum",
        price: "$32",
        image: "/images/eight.webp",
        description: "A hydrating serum for your skincare routine."
      },
    ],

    "Moisturizers": [
      {
        id: 13,
        name: "Daily Moisturizing Cream",
        price: "$32",
        image: "/images/eight.webp",
        description: "A rich daily moisturizer for a comfortable skin feel."
      },
      {
        id: 14,
        name: "Lightweight Face Lotion",
        price: "$27",
        image: "/images/eight.webp",
        description: "A lightweight moisturizer for everyday use."
      },
      {
        id: 15,
        name: "Nourishing Night Cream",
        price: "$38",
        image: "/images/eight.webp",
        description: "A nourishing cream for your evening routine."
      },
      {
        id: 16,
        name: "Daily Hydration Gel",
        price: "$29",
        image: "/images/eight.webp",
        description: "A refreshing gel moisturizer."
      },
    ],

    "Sunscreen": [
      {
        id: 17,
        name: "Daily Sun Protection",
        price: "$26",
        image: "/images/eight.webp",
        description: "A sunscreen essential for your daytime routine."
      },
      {
        id: 18,
        name: "Invisible Sun Fluid",
        price: "$30",
        image: "/images/eight.webp",
        description: "A lightweight sun protection fluid."
      },
      {
        id: 19,
        name: "Daily Face SPF",
        price: "$28",
        image: "/images/eight.webp",
        description: "A daily sunscreen for your face."
      },
      {
        id: 20,
        name: "Sun Care Cream",
        price: "$25",
        image: "/images/eight.webp",
        description: "A daily sun care essential."
      },
    ],
  };

  const [cart, setCart] = useState([]);

  const AddToCart = function (product, quantity) {
    setCart(prevCart => [
      ...prevCart,
      { ...product, quantity: quantity || 1 }
    ]);

    LuminaToast.fire({
      icon: 'success',
      title: 'Added to your cart',
      text: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <BrowserRouter>
      <Header cart={cart} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />

              <Products
                activeTab={activeTab}
                Buttons={Buttons}
                Product={Product}
                setActiveTab={setActiveTab}
                AddToCart={AddToCart}
              />
            </>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
