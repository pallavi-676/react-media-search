import React from 'react'
import { removeCollection } from '../redux/features/collectionSlice'
import { useDispatch } from 'react-redux'
import { removeToast } from '../redux/features/collectionSlice'


const CollectionCard = ({ item }) => {

    const dispatch = useDispatch()

    const removeFromCollection = (item) => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }

    return (
        <div className=' w-65  relative h-65 bg-white rounded-xl overflow-hidden '>
            <a target='_blank' href={item.url} className='h-full'>
                {item.type == 'photo' ? <img
                    className='h-full w-full object-cover object-center' src={item.src} alt='' /> : ''}

                {item.type == 'video' ? <video
                    className='h-full w-full object-cover object-center'
                    autoPlay loop muted src={item.src} /> : ''}

                {item.type == 'gif' ? <img
                    className='h-full w-full object-cover object-center'
                    src={item.src} alt='' /> : ''}

                {item.type == 'sticker' ? <img
                    className='h-full w-full object-cover object-center'
                    src={item.src} alt='' /> : ''}
            </a>
            <div id='bottom' className='h-[25%] w-full  px-5 py-6 justify-between items-center flex  text-white absolute bottom-0'>
                <h2 className='text-s capitalize h-14 overflow-hidden'>{item.title}</h2>
                <button onClick={() => {
                    removeFromCollection(item)
                }}
                    className='bg-red-300 rounded px-3 py-1  cursor-pointer active:scale-95'>Remove</button>
            </div>
        </div>
    )
}

export default CollectionCard
