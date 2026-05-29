import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer, Slide } from 'react-toastify';

const App = () => {

  return (
    <div className='min-h-screen w-full text-[#e8d8bb] bg-[#E4D0D0] '>

      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/collection' element={<CollectionPage />}></Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />

    </div>
  )
}

export default App
