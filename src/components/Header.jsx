import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-800'>
        <h1 className='text-white text-lg font-bold'>logo</h1>
        <div className='flex space-x-4 '>
            <a href='#' className='text-gray-300 hover:text-white'>Home</a>
            <a href="#" className='text-gray-300 hover:text-white'>About</a>
            <a href="#" className='text-gray-300 hover:text-white'>Services</a>
            <a href="#" className='text-gray-300 hover:text-white'>Contact</a>
        </div>
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md'> Connect</button>
    </div>
  )
}

export default Header