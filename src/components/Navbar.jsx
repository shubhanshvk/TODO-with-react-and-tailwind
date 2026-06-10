import React from 'react'

const Navbar = () => {
    return (
        <nav className='flex justify-between p-3 text-white bg-slate-500'>
            <div className="logo font-bold text-xl mx-8">iTask</div>
            <ul className='flex gap-3.5 mx-9'>
                <li className='hover:font-bold transition-all cursor-pointer'>Home</li>
                <li className='hover:font-bold transition-all cursor-pointer'>Your Task</li>
            </ul>
        </nav>
    )
}

export default Navbar
