
import React, { useEffect, useState } from 'react'

export default function Services() {

    const [services, setServices] = useState([])

    async function getServices() {
        const response = await fetch(
            'https://dummyjson.com/products/category-list'
        )

        const data = await response.json()

        setServices(data.slice(0, 6))
    }

    useEffect(() => {
        getServices()
    }, [])

    return (
        <div className="min-h-screen bg-[#FDFBF8] text-[#49382E]">

            <h1 className="text-4xl font-serif text-center py-16">
                Our Services
            </h1>

            <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6 px-6">

                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-[#F8F3EC] p-8 rounded-xl text-center"
                    >
                        <h2 className="capitalize font-serif text-xl">
                            {service.replaceAll('-', ' ')}
                        </h2>
                    </div>
                ))}

            </div>

        </div>
    )
}
