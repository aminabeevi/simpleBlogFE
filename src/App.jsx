import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import List from './pages/List'
import Addpost from './pages/Addpost'
import Detail from './pages/Detail'

function App() {
 

  return (
    <>
     <Routes>
      <Route path='/' element={<List/>} />
       <Route path='/detail' element={<Detail/>} />
        <Route path='/addpost' element={<Addpost/>} />

     </Routes>
    </>
  )
}

export default App
