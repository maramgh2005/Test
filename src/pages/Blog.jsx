
import React, { useEffect, useState } from 'react'

export default function Blog() {

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    async function getPosts() {
        try {
            const response = await fetch('https://dummyjson.com/posts')
            const data = await response.json()

            setPosts(data.posts)

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPosts()
    }, [])

    return (
        <div className="min-h-screen bg-[#FDFBF8] text-[#49382E]">

            <section className="text-center py-16 px-5">
                <h1 className="text-4xl font-serif mb-4">
                    Our Blog
                </h1>

                <p className="text-[#806F62]">
                    Tips and ideas for your daily skincare routine.
                </p>
            </section>

            <section className="max-w-6xl mx-auto px-6 pb-20">

                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {posts.slice(0, 6).map((post) => (
                            <div
                                key={post.id}
                                className="bg-[#F8F3EC] p-7 rounded-xl"
                            >
                                <h2 className="text-xl font-serif mb-4">
                                    {post.title}
                                </h2>

                                <p className="text-[#806F62] leading-7">
                                    {post.body}
                                </p>
                            </div>
                        ))}

                    </div>
                )}

            </section>

        </div>
    )
}
