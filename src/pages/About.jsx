
import React from 'react'

export default function About() {
    return (
        <div className="bg-[#FDFBF8] text-[#49382E] min-h-screen">

            {/* Title */}
            <section className="text-center py-16 px-5">
                <h1 className="text-4xl font-serif mb-4">
                    About Us
                </h1>

                <p className="text-[#806F62] max-w-xl mx-auto leading-7">
                    Welcome to SKINORA, a place where skincare meets
                    simplicity and everyday care.
                </p>
            </section>

            {/* About Content */}
            <section className="max-w-5xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-10 items-center">

                <div>
                    <img
                        src="/images/about.jpg"
                        alt="Skincare products"
                        className="w-full h-[350px] object-cover rounded-xl"
                    />
                </div>

                <div>
                    <h2 className="text-2xl font-serif mb-5">
                        Our Story
                    </h2>

                    <p className="text-[#806F62] leading-8 mb-5">
                        SKINORA is a skincare store created to make
                        discovering skincare products easier and more enjoyable.
                    </p>

                    <p className="text-[#806F62] leading-8">
                        Our goal is to help you find products that suit
                        your needs and make skincare part of your daily routine.
                    </p>
                </div>

            </section>

        </div>
    )
}
