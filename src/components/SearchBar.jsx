import { React, useState } from 'react'
import { useDispatch } from 'react-redux'  
import { setQuery } from '../redux/features/searchSlice'  

const SearchBar = () => {

    const [text, setText] = useState("")

    const dispatch = useDispatch()                 /* { this is for dispatching the action to the store, we will 
                                                        use it later when we will create the action and reducer } */


    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text))          /* { this is for dispatching the action to the store, we will use it later when we will create the action and reducer } */

        setText("")                         /* { so this is for clearing the input field after submit, otherwise the text will remain in
                                           the input field even after submit, and we want to clear it after submit } */
        
    }

    return (
        <div>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className="flex gap-5 px-12 py-6 bg-[#D5B4B4] ">
                <input
                    required className=" w-full  text-[#867070] border-2 px-4 py-2 text-xl rounded-2xl outline-none bg-transparent "
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Search..."
                />
                <button className=" active:scale-95 text-[#020f0e]  bg-[#867070] font-bold py-2 px-4 rounded-2xl hover:bg-[#eeb6b6] cursor-pointer">Search</button>
            </form>
        </div>
    )
}

export default SearchBar
