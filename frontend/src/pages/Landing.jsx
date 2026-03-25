import React from 'react'
import { Link } from 'react-router-dom'

const Landing = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-600 via-blue-500 to-purple-600">
            <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Secure Authentication Made Simple</h2>
                <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl">Build trust with your users through seamless and secure authentication</p>
                <Link to="/register" className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg">Get Started Free</Link>
            </div>
           
        </div>
    )
}

export default Landing