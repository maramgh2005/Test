
import React, { useState, useEffect } from 'react';
import { navitems } from "../data/navitems";
import {
    Droplet,
    Search,
    User,
    Heart,
    ShoppingCart,
    X
} from "lucide-react";
import { Link } from 'react-router-dom'
export default function Header({ cart = [] }) {

    const [showcart, setShowCart] = useState(false);

    const [weather, setWeather] = useState(null)

    useEffect(() => {

        async function getWeather() {
            try {
                const response = await fetch(
                    'https://api.open-meteo.com/v1/forecast?latitude=31.5&longitude=34.4667&current=temperature_2m,weather_code&timezone=auto'
                )

                const data = await response.json()

                setWeather(data.current)

            } catch (error) {
                console.log(error)
            }
        }

        getWeather()

    }, [])

    return (
        <header className="w-full">


            <div className="text-[#49382E] text-sm flex items-center gap-2">
                <span>🌤️</span>

                {weather ? (
                    <span>
                        Gaza: {weather.temperature_2m}°C
                    </span>
                ) : (
                    <span>Loading weather...</span>
                )}
            </div>



            <nav className="relative flex items-center justify-between h-[130px] px-8 md:px-12 bg-white">

                <ul className="flex items-center gap-6 list-none m-0 p-0">
                    {navitems.map((e, index) => (
                        <li key={index}>
                            <Link
                                to={e.link}
                                className="text-[19px] text-[#49382E] no-underline font-serif hover:text-[#B89558] transition-colors duration-200"
                            >
                                {e.name}
                            </Link>
                        </li>
                    ))}
                </ul>


                <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center select-none">

                    <Droplet
                        size={32}
                        strokeWidth={1.5}
                        className="text-[#B89558]"
                    />

                    <h1 className="mt-1 mb-0 text-[34px] leading-none tracking-[7px] font-bold text-[#49382E] [font-family:'Cormorant_Garamond',serif]">
                        SKINORA
                    </h1>

                    <p className="mt-1.5 mb-0 text-[10px] tracking-[5px] font-semibold text-[#B89558] uppercase">
                        SKINCARE & BEAUTY
                    </p>
                </div>


                <div className="flex items-center gap-6 text-[#49382E]">



                    <button
                        aria-label="Cart"
                        className="relative hover:text-[#B89558] transition-colors cursor-pointer"
                        onClick={() => setShowCart(!showcart)}
                    >
                        <ShoppingCart size={23} strokeWidth={1.8} />

                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-[#B89558] text-white text-[10px]">
                                {cart.length}
                            </span>
                        )}
                    </button>

                </div>

            </nav>


            {showcart && (
                <div
                    className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
                    onClick={() => setShowCart(false)}
                >

                    <aside
                        className="w-full max-w-md h-full bg-[#FAF7F2] text-[#49382E] shadow-2xl flex flex-col border-l border-[#E6DDD0]"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="px-6 py-5 border-b border-[#E6DDD0] flex items-center justify-between">

                            <h2 className="text-xl font-serif tracking-wide">
                                Your Skincare Bag
                            </h2>

                            <button
                                onClick={() => setShowCart(false)}
                                className="rounded-full bg-[#F3E4D5] p-3 hover:bg-[#E8D6C3]"
                            >
                                <X size={22} />
                            </button>

                        </div>

                        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">

                            {cart.length === 0 ? (

                                <p className="text-sm text-[#7A6252] text-center mt-10">
                                    Your bag is waiting for something special ✨
                                </p>

                            ) : (

                                cart.map((e, index) => (

                                    <div
                                        key={e.id || index}
                                        className="flex items-center gap-4 pb-4 border-b border-[#ECE4D8]"
                                    >

                                        <img
                                            src={e.image}
                                            alt={e.name}
                                            className="w-16 h-16 rounded-lg object-cover bg-[#F3EDE2]"
                                        />

                                        <div>
                                            <h3 className="text-sm font-medium">
                                                {e.name}
                                            </h3>

                                            <p className="text-xs text-[#7A6252] mt-1">
                                                {e.price}
                                            </p>
                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </aside>

                </div>
            )}

        </header>
    );
}
