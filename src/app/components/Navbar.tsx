import React from 'react'
import Link from 'next/link'

function Navbar() {
    return (
        <div className="navbar bg-white border-b-2 h-10 sticky top-0 z-50 ">
            <div className="flex-none">
                <Link href="/" className="text-black text-2xl ml-6">Profile</Link>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2">
                <h1 className='text-2xl font-bold'>Freelancer</h1>
            </div>
            <div className="flex-1 flex justify-end">
                <div className="dropdown dropdown-end md:hidden">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-white rounded-box w-52 text-black border">
                        <li><a href="#project">Project</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    
                </div>
                <ul className="menu menu-horizontal p-5 text-xl hidden md:flex">
                    <li><a href="#project" className='text-bold'>Project</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar