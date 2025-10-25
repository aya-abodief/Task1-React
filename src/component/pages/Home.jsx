import React from 'react'
import img from '../../assets/imgPortofolio/avataaars.svg'
import Navbar from '../Navbar'
export default function Home() {
    return (
       <>
       
        <div className='bg-success text-center py-5 text-white'>

            <div className="w-75 mx-auto py-5 ">
             <div> <img className='w-25' src={img} alt="" /></div>  

                <h3 className='p-2'>START FRAMEWORK</h3>
                <div className='starWhite'><i className='fa-solid fa-star'></i></div>
                <p className='pb-5'>Graphic Artist - Web Designer - Illustrator</p>
            </div>


        </div>
        </>
    )
}
