import React from 'react'
import { setActiveTab } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'

const Tabs = () => {

    const tabs = ['photos', 'videos', 'Gifs', 'stickers']

    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)
    return (
        <div className='flex gap-10 p-10 '>
            {tabs.map(function (element, index) {
                return (
                    <button
                        className={` ${activeTab==element?'bg-[#eeb6b6] hover:text-black':'bg-transparent hover:text-black'} gap-3 py-2 px-4  transition rounded-2xl uppercase hover:bg-[#867070] cursor-pointer active:scale-95 text-white`}
                        key={index}
                        onClick={() =>
                            dispatch(setActiveTab(element))}
                    >{element}</button>
                )
            })}
        </div>
    )
}

export default Tabs
