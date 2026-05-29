import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
    return (
        <div>
            <div className='flex justify-between items-center px-10 py-6 bg-[#867070]'>

                <Link to='/' className='text-2xl text-[#b8a568] font-semibold'>
                    Media Search
                </Link>

                <div className='flex gap-5 text-xl text-[#b8a568] items-center'>

                    <Link className=' text-base rounded px-4 py-2 bg-[#D5B4B4] text-[#020f0e] font-meduim hover:bg-[#eeb6b6] active:scale-95'
                        to='/'>
                        Search
                    </Link>

                    <Link className='text-base rounded px-4 py-2 bg-[#D5B4B4] text-[#020f0e] font-medium hover:bg-[#eeb6b6] active:scale-95'
                        to='/collection'>
                        Collection
                    </Link>

                </div>

            </div>
        </div>
    )
}

export default Navbar
