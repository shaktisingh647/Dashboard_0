import React from 'react'

export const Navbar = () => {
  return (
    <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
        
        <div>
            <h1 className='text-3xl'>CSX</h1>
        </div>

        <div className='flex list-none gap-3'>
            <li>Knowledge</li>
            <li>Catalogue</li>
            <li>My Ticket Status</li>
            <li>System Status</li>
            <li>Platform</li>
            <li>Cart</li>
        </div>

        <div>
            <p>Shakti Singh</p>
        </div>

        
        
    </div>
  )
}
