import React, { useState } from 'react'
import Navbar from '../Navbar'
import img1 from '../../assets/imgPortofolio/poert1.png'
import img2 from '../../assets/imgPortofolio/port2.png'
import img3 from '../../assets/imgPortofolio/port3.png'
import Card from './Card'
export default function Portofolio() {

const [img,setImg] =useState([

  img1,img2,img3,img1,img2,img3
])


  return (
    <>
    
      <div className="container">
        <div className="text-center mainColor py-4">

          <h2 className='fs-1 fw-bold py-2'>PORTOFOLIO COMPONENT</h2>
          <div className='star py-2'><i className='fa-solid fa-star'></i></div>
        </div>
        <div className="row g-5 mb-5">
           {img.map((img)=>
            {
              return   <div className="col-md-4"><Card img={img} /></div>  
               
            }
            
            )}
      
        
        </div>
      </div>

    </>
  )
}
