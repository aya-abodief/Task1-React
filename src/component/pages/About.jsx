import React from 'react'
import Navbar from '../Navbar'

export default function About() {
  return (
    <>
      <Navbar />
      <div className='bgColor py-5 text-white'>
        <div className="container pt-5">


          <div className="text-center py-5">
            <h2 className='fs-1 fw-bold py-2'>ABOUT COMPONENT</h2>
            <div className='starWhite py-2'><i className='fa-solid fa-star'></i></div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="inner p-3 pb-5">
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="inner p-3 pb-5">
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
