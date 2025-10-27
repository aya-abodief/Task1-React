// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './component/Footer'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './index.css'
import Navbar from './component/Navbar'
import Home from './component/pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './component/pages/About'
import Portofolio from './component/pages/Portofolio'
import Contact from './component/pages/Contact'
import Not from './component/pages/Not'
import MainLayout from './component/pages/MainLayout'


const router = createBrowserRouter([
  { path: "/", element: <MainLayout />, children: [

 
  { index: true, element: <Home /> },
  { path: 'home', element: <Home /> },
  { path: "about", element: <About /> },
  { path: "portofolio", element: <Portofolio /> },
  { path: "contact", element: <Contact /> },
  { path: "*", element: <Not /> }
 ]
  
  },
   { path: "*", element: <Not /> }


])



function App() {

  return (
    <>

      {/* <Navbar/> */}
      {/* <Home/> */}

  <RouterProvider router={router} />


    
      {/* <Footer /> */}
    </>
  )
}

export default App
