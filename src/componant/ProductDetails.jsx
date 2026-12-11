
import React, { useState } from "react";
import {
    X,
    ShoppingCart,
    Droplet,
    Leaf,
    Sparkles,
    Plus,
    Minus,
    Check
} from "lucide-react";

export default function ProductDetails({ product, onClose, AddToCart }) {

    if (!product) return null;

    const [quantity, setQuantity] = useState(1);

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#302319]/60 backdrop-blur-sm p-4"
        >

            <div
                onClick={(e) => e.stopPropagation()}
                className="relative grid w-full max-w-6xl grid-cols-1 md:grid-cols-2 bg-[#FFFCF8] shadow-2xl max-h-[90vh] overflow-y-auto"
            >


                <button
                    onClick={onClose}
                    className="absolute right-5 top-5 z-20 rounded-full bg-white p-3 text-[#49382E] shadow-sm hover:bg-[#F1E8DE] transition"
                >
                    <X size={22} />
                </button>


                <div className="relative bg-[#F3EDE4] min-h-[350px] md:min-h-[600px] flex items-center justify-center overflow-hidden">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full max-h-[600px] object-contain p-8 md:p-12"
                    />

                    <span className="absolute bottom-6 left-6 text-[10px] tracking-[3px] uppercase text-[#8B7563]">
                        SKINORA BEAUTY COLLECTION
                    </span>

                </div>


                <div className="p-7 md:p-12 flex flex-col justify-center">

                    <div className="flex items-center gap-2 text-[#B89558]">
                        <Sparkles size={15} />
                        <span className="text-[11px] tracking-[3px] uppercase">
                            Your Daily Skin Essential
                        </span>
                    </div>

                    <h1 className="mt-5 text-3xl md:text-5xl text-[#49382E] font-medium [font-family:'Cormorant_Garamond',serif]">
                        {product.name}
                    </h1>

                    <p className="mt-4 text-2xl text-[#A87555] font-medium">
                        {product.price}
                    </p>


                    <p className="mt-6 text-[14px] leading-8 text-[#806F62]">
                        {product.description ||
                            "A carefully selected skincare essential designed to support your daily skincare routine and leave your skin feeling fresh and nourished."}
                    </p>


                    <div className="mt-8 border-y border-[#E8DED2] py-6">

                        <p className="text-[12px] tracking-[2px] uppercase text-[#49382E] mb-5">
                            Product Highlights
                        </p>

                        <div className="grid grid-cols-2 gap-5">

                            <div className="flex items-center gap-3">
                                <div className="bg-[#F3E9DC] p-3 rounded-full">
                                    <Droplet size={20} className="text-[#A87555]" />
                                </div>

                                <span className="text-[12px] text-[#705C4E]">
                                    Skin Hydration
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="bg-[#F3E9DC] p-3 rounded-full">
                                    <Leaf size={20} className="text-[#A87555]" />
                                </div>

                                <span className="text-[12px] text-[#705C4E]">
                                    Daily Care
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="bg-[#F3E9DC] p-3 rounded-full">
                                    <Sparkles size={20} className="text-[#A87555]" />
                                </div>

                                <span className="text-[12px] text-[#705C4E]">
                                    Healthy Glow
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="bg-[#F3E9DC] p-3 rounded-full">
                                    <Check size={20} className="text-[#A87555]" />
                                </div>

                                <span className="text-[12px] text-[#705C4E]">
                                    Easy Routine
                                </span>
                            </div>

                        </div>

                    </div>


                    <div className="mt-7">

                        <p className="text-[11px] tracking-[2px] uppercase text-[#49382E] mb-3">
                            Quantity
                        </p>

                        <div className="flex items-center justify-between border border-[#E4D8CA] w-[130px] px-4 py-3">

                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="text-[#705C4E] hover:text-[#B89558]"
                            >
                                <Minus size={16} />
                            </button>

                            <span className="text-sm text-[#49382E]">
                                {quantity}
                            </span>

                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="text-[#705C4E] hover:text-[#B89558]"
                            >
                                <Plus size={16} />
                            </button>

                        </div>

                    </div>


                    <button
                        onClick={() => {
                            AddToCart?.(product, quantity);
                            onClose();
                        }}
                        className="group mt-7 flex items-center justify-center gap-3 w-full bg-[#49382E] text-white py-4 text-[12px] tracking-[2px] uppercase hover:bg-[#A87555] transition-all duration-300"
                    >

                        <ShoppingCart size={19} />

                        Add To Bag

                    </button>

                    <p className="text-center text-[10px] tracking-[1px] text-[#A08C7C] mt-5">
                        A LITTLE CARE MAKES A BEAUTIFUL DIFFERENCE
                    </p>

                </div>

            </div>

        </div>
    );
}
