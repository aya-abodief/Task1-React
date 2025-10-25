import React from 'react'
import Navbar from '../Navbar'

export default function Contact() {
  return (
    <>
        <div className="py-5">
        <div className="w-75 m-auto text-center mainColor">
      
        <h2 className='fs-1 fw-bold py-2'>CONTACT SECTION</h2>
        <div className='star py-2'><i className='fa-solid fa-star'></i></div>
    </div> 
        <form action="" className='py-5 w-50 mx-auto'>
          <div className="mb-4">
            {/* <label for="" ></label> */}
            <input type="text" className="form-control border-0 border-bottom rounded py-2" id="" placeholder="userName" />
          </div>
          <div className="mb-4">
            {/* <label for="" ></label> */}
            <input type="number" className="form-control border-0 border-bottom rounded py-2" id="" placeholder="userAge" />
          </div>
          <div className="mb-4">
            {/* <label for="" ></label> */}
            <input type="email" className="form-control border-0 border-bottom rounded py-2" id="" placeholder="userEmail" />
          </div>
          <div className="mb-4">
            {/* <label for="" ></label> */}
            <input type="password" className="form-control border-0 border-bottom rounded py-2" id="" placeholder="userPassword" />
          </div>
          <button className="btn text-white"> send Message </button>

        </form>

      </div>
    </>
  )
}
