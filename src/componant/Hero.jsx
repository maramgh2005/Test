
import React from 'react';


export default function Hero() {
    return (
        <section
            id="home"
            className="relative w-full h-[540px] md:h-[620px] bg-cover bg-no-repeat bg-right overflow-hidden"
            style={{ backgroundImage: "url('/images/heroImage.jpg')" }}
        >


            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3EC]/80 via-[#F8F3EC]/40 to-transparent" />


            <div className="relative z-10 h-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col justify-center">

                <div className="max-w-md">

                    <p className="text-[12px] tracking-[4px] uppercase text-[#A87555] font-semibold mb-4">
                        The Art of Skincare
                    </p>

                    <h1 className="text-[42px] md:text-[58px] leading-[1.12] font-bold text-[#49382E] [font-family:'Cormorant_Garamond',serif]">
                        Reveal Your
                        <br />
                        Natural Glow
                    </h1>

                    <p className="mt-5 text-[15px] md:text-[16px] leading-[1.8] text-[#6B5B50]">
                        Discover a world of gentle skincare essentials,
                        thoughtfully selected to nourish your skin
                        and bring out its natural beauty.
                    </p>

                    <button
                        className="group inline-flex items-center gap-4 mt-8 px-8 py-3.5 bg-[#A87555] text-white hover:bg-[#49382E] text-[13px] tracking-[1.5px] font-medium rounded-sm transition-all duration-300"
                    >
                        <span>EXPLORE COLLECTION</span>

                        <span className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                        </span>
                    </button>

                    <div className="flex items-center gap-3 mt-9">
                        <span className="w-10 h-[1px] bg-[#B89558]"></span>
                        <span className="text-[10px] tracking-[3px] text-[#7A6252] uppercase">
                            Your Skin, Your Story
                        </span>
                    </div>

                </div>

            </div>
        </section>
    );
}
