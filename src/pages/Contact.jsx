
import React from 'react'
import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'

export default function Contact() {

    const form = useRef()
    const [message, setMessage] = useState('')

    async function sendEmail(e) {
        e.preventDefault()

        try {
            await emailjs.sendForm(
                'service_uhv3gej',
                'template_fb629ib',
                form.current,
                '6U1K9z8mKy-1CgyH6'

            )

            setMessage('Message sent successfully!')
            form.current.reset()

        } catch (error) {
            setMessage('Something went wrong. Please try again.')
            console.log(error)
        }
    }

    return (
        <div className="min-h-screen bg-[#FDFBF8] text-[#49382E] py-16 px-6">

            <h1 className="text-4xl font-serif text-center mb-4">
                Contact Us
            </h1>

            <p className="text-center text-[#806F62] mb-10">
                We'd love to hear from you.
            </p>

            <form
                ref={form}
                onSubmit={sendEmail}
                className="max-w-xl mx-auto flex flex-col gap-5"
            >

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="p-4 border border-[#E5D8C8] rounded-lg outline-none bg-white"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="p-4 border border-[#E5D8C8] rounded-lg outline-none bg-white"
                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    required
                    rows="5"
                    className="p-4 border border-[#E5D8C8] rounded-lg outline-none bg-white"
                />

                <button
                    type="submit"
                    className="bg-[#49382E] text-white py-3 rounded-lg hover:bg-[#B89558] transition"
                >
                    Send Message
                </button>

                <p className="text-center text-sm">
                    {message}
                </p>

            </form>



            <section className="max-w-5xl mx-auto mt-16 px-6 pb-16">
                <h2 className="text-3xl font-serif text-center mb-4">
                    Find Us
                </h2>

                <p className="text-center text-[#806F62] mb-8">
                    Visit SKINORA and discover your skincare essentials.
                </p>

                <div className="w-full h-[350px] rounded-xl overflow-hidden border border-[#E5D8C8]">
                    <iframe
                        src="https://www.openstreetmap.org/export/embed.html?bbox=34.43%2C31.48%2C34.50%2C31.53&layer=mapnik&marker=31.505%2C34.465"
                        title="SKINORA Location"
                        className="w-full h-full"
                        loading="lazy"
                    ></iframe>
                </div>
            </section>

        </div>
    )
}
