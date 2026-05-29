import React, { useEffect } from 'react'
import { fetchGifs } from '../api/mediaApi'
import { fetchStickers } from '../api/mediaApi'
import { fetchPhotos } from '../api/mediaApi'
import { fetchVideos } from '../api/mediaApi'
import { setLoading, setQuery, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'



const ResultGrid = () => {


    const dispatch = useDispatch()
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)



    useEffect(() => {
        if (!query) return
        /* { this is for preventing the API call when the query is empty, otherwise it will make an API call with an empty query and it will return all the results which we don't want } */
        const getData = async () => {

            try {
                dispatch(setLoading())
                let data = []

                if (activeTab === 'photos') {
                    const response = await fetchPhotos(query)

                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description || 'Untitled',
                        thumbnail: item.urls.small,
                        src: item.urls.regular,
                        url: item.links.html,
                    }))
                }

                if (activeTab === 'videos') {
                    const response = await fetchVideos(query)

                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'Untitled',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url,
                    }))
                }

                if (activeTab === 'Gifs') {
                    const response = await fetchGifs(query)

                    data = response.data.map((item) => ({
                        id: item.id,
                        type: 'gif',
                        title: item.title || 'Untitled',
                        thumbnail: item.images.fixed_width_small.url,
                        src: item.images.original.url,
                        url: item.url,
                    }))
                }

                if (activeTab === 'stickers') {
                    const response = await fetchStickers(query)

                    data = response.data.map((item) => ({
                        id: item.id,
                        type: 'sticker',
                        title: item.title || 'Untitled',
                        thumbnail: item.images.fixed_width_small.url,
                        src: item.images.original.url,
                        url: item.url,
                    }))
                }

                dispatch(setResults(data))

            } catch (err) {
                dispatch(setError('Failed to fetch data 🥲. Please try again later 🙏🏻😭'))
            }
        }

        if (query) {
            getData()
        }

    }, [query, activeTab, dispatch])

    if (loading) return <h1>Loading...</h1>
    if (error) return <h1>Error: {error}</h1>

    return (
        <div className='flex flex-wrap w-full  justify-between gap-5 overflow-auto px-10 '>
            {results.map((item, index) => {
                return <div key={index}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid
