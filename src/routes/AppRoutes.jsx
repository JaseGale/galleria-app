import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from '../layout/Layout'
import Home from '../pages/Home'
import ArtDetail from '../pages/ArtDetail'

function AppRoutes() {
  return (
    <BrowserRouter>
        <Routes element={<Layout/>}>
            <Route index path='/' element={<Home/>}/>
            <Route path='/art-details/:id' element={<ArtDetail/>}/>            
        </Routes>
    </BrowserRouter>    
  )
}

export default AppRoutes