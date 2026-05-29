import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {

    const collection = useSelector((state) => state.collection.items)

    const dispatch = useDispatch()

    const clearTheCollection = () => {
        dispatch(clearCollection())
    }

    if (collection.length === 0) {
        return (
            <div className='flex items-center justify-center py-4'>

                <h2 className='text-2xl text-[#867070] font-semibold'>
                    Your collection is empty 
                </h2>

            </div>
        )
    }

    return (
        <div className='px-10 py-6 overflow-auto'>

            <div className='flex justify-between mb-4'>

                <h2 className='text-2xl text-[#867070] font-semibold'>
                    My Collection
                </h2>

                <button
                    onClick={() => {
                        clearTheCollection()
                    }}

                    className='bg-[#D5B4B4] text-[#020f0e] font-medium rounded px-4 py-2 hover:bg-[#eeb6b6] active:scale-95 transition'
                >
                    Clear Collection
                </button>

            </div>

            <div className='text-black flex justify-start w-full flex-wrap gap-4'>

                {collection.map((item) => {
                    return (
                        <div key={item.id}>
                            <CollectionCard item={item} />
                        </div>
                    )
                })}

            </div>

        </div>
    )
}

export default CollectionPage