import React from 'react'
import {NavLink} from 'react-router-dom'

export default function Navbar() {
  return (
   <>
       <nav className="navbar navbar-expand-lg py-4 fixed-top footer border-0">
        <div className="container">
         <NavLink className="text-decoration-none text-white fw-bold h3" to="/home">START FRAMEWORK</NavLink>
               <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
                aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
       <div className="collapse navbar-collapse " id="navbarNavDropdown">

                 <ul className="navbar-nav" id="spy"> 
                
                    <li className="nav-item px-2">
                     <NavLink className="nav-link text-white fw-bold" to="/about">ABOUT</NavLink>
                    </li>
                    <li className="nav-item px-2">
                     <NavLink className="nav-link text-white fw-bold" to="/portofolio">PORTOFOLIO</NavLink>
                    </li>
                    <li className="nav-item px-2">
                     <NavLink className="nav-link text-white fw-bold" to="/contact">CONTACT</NavLink>
                    </li>
            
                </ul>
           </div>
        </div>
    </nav>
   </>
  )
}
