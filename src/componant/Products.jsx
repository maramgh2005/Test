
import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import ProductDetails from './ProductDetails';

export default function Products({
    Product,
    Buttons,
    activeTab,
    setActiveTab,
    AddToCart
}) {

    const [selectedProduct, setSelectedProduct] = useState(null);

    const p = Product[activeTab];

    return (
        <section
            id="shop"
            className="w-full bg-[#FDFBF8] py-20 px-6 md:px-14"
        >

            {/* Section Heading */}
            <div className="text-center max-w-2xl mx-auto">

                <p className="text-[11px] tracking-[4px] uppercase text-[#B89558] font-semibold mb-3">
                    Discover Your Beauty
                </p>

                <h2 className="text-[36px] md:text-[46px] tracking-[2px] uppercase text-[#49382E] font-medium [font-family:'Cormorant_Garamond',serif]">
                    The Skincare Edit
                </h2>

                <p className="mt-3 text-[14px] text-[#8A786A] leading-7">
                    Thoughtfully selected essentials to nourish,
                    hydrate and reveal your natural glow.
                </p>

            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-3 my-10 justify-center">

                {Buttons.map((e, index) => (

                    <button
                        key={index}
                        onClick={() => setActiveTab(e)}
                        className={`px-7 py-2.5 text-[13px] tracking-wide transition-all duration-300 cursor-pointer rounded-sm
                        ${activeTab === e
                                ? "bg-[#49382E] text-white shadow-md"
                                : "bg-transparent border border-[#D9CABC] text-[#705C4E] hover:bg-[#F1E8DE]"
                            }`}
                    >
                        {e}
                    </button>

                ))}

            </div>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

                {p.map((e, index) => (

                    <div
                        key={e.id || index}
                        onClick={() => setSelectedProduct(e)}
                        className="group cursor-pointer"
                    >

                        {/* Product Image */}
                        <div className="relative h-[320px] bg-[#F5F0E9] overflow-hidden">

                            <img
                                src={e.image}
                                alt={e.name}
                                className="w-full h-full object-contain p-5 transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Small Label */}
                            {index === 0 && (
                                <span className="absolute top-4 left-4 bg-white/90 px-3 py-1.5 text-[9px] tracking-[2px] text-[#8B674D] uppercase">
                                    Featured
                                </span>
                            )}

                            {/* Hover Details */}
                            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">

                                <div className="flex items-center justify-center gap-2 bg-white/95 py-3 text-[11px] tracking-[2px] text-[#49382E] uppercase">
                                    Discover Product
                                    <ArrowUpRight size={15} />
                                </div>

                            </div>

                        </div>

                        {/* Product Information */}
                        <div className="pt-5 pb-3 text-center">

                            <p className="text-[10px] tracking-[2px] text-[#B89558] uppercase mb-2">
                                SKINORA COLLECTION
                            </p>

                            <h3 className="text-[17px] font-medium text-[#49382E] [font-family:'Cormorant_Garamond',serif]">
                                {e.name}
                            </h3>

                            <p className="mt-2 text-[14px] text-[#806B5B]">
                                {e.price}
                            </p>

                            <div className="w-8 h-[1px] bg-[#C8A15A] mx-auto mt-4 transition-all duration-300 group-hover:w-16" />

                        </div>

                    </div>

                ))}

            </div>

            {/* Bottom Message */}
            <div className="flex justify-center items-center gap-2 mt-14 text-[#9A806B]">

                <Sparkles size={16} />

                <p className="text-[11px] tracking-[2px] uppercase">
                    A Little Care, A Lot of Glow
                </p>

            </div>

            {/* Product Details */}
            {selectedProduct && (

                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    AddToCart={AddToCart}
                />

            )}

        </section>
    );
}
