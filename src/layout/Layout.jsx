import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router'
import Box from '../components/Box'
//import Footer from './Footer'

function Layout() {
  return (
    <Box>
        <Header/>
        <Outlet/>
    </Box>
  )
}

export default Layout