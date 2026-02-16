import React from 'react'
import pic from '../../assets/pic.svg'

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-7xl">

            <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">

                <div className="relative z-10 max-w-screen-xl px-4 py-16 mx-auto sm:px-6 lg:px-8">

                    <div className="flex justify-center">

                        {/* IMAGE ONLY */}
                        <img className="w-96" src={pic} alt="hero" />

                    </div>

                </div>

            </aside>

            {/* HEADING BELOW */}
            <h1 className="text-center text-2xl sm:text-5xl py-10 font-medium">
                Lorem Ipsum Yojo
            </h1>

        </div>
    )
}
