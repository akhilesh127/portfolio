import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm">&copy; 2025 Akhilesh Dangi. All rights reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                    <a href="#" className="hover:text-white">Contact</a>
                </div>
            </div>
        </div>
    </footer>

    </div>
  )
}

export default Footer