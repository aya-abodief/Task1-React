import React from 'react'

export default function Footer() {
    return (<>
 
        <footer className='footer p-5'>
            <div className="container text-center py-5">
                <div className="row">
                    <div className="col-md-4">
                        <div className="inner">
                            <h3>LOCATION</h3>
                            <p>2215 John Daniel Drive</p>
                            <p>Clark, MO 65243</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="inner">
                            <h3>AROUND THE WEB</h3>
                           <div className='m-4'>
                           <span className='icon mx-2'><i className="fa-brands fa-facebook"></i></span> 
                           <span className='icon mx-2'><i className="fa-brands fa-twitter"></i></span> 
                           <span className='icon mx-2'><i className="fa-brands fa-linkedin"></i></span> 
                           <span className='icon mx-2'><i className="fa-brands fa-globe"></i></span> 
                           {/* <i _ngcontent-tgw-c21="" className="fa-brands fa-twitter mx-2 icon"></i>
                           <i _ngcontent-tgw-c21="" className="fa-brands fa-linkedin-in mx-2 icon"></i>
                           <i _ngcontent-tgw-c21="" className="fa-solid fa-globe mx-2 icon"></i> */}
                           </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="inner">
                            <h3>ABOUT FREELANCER</h3>
                            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                        </div>
                    </div>
                </div>
            </div>
            
        </footer>
        <div className='copyRighy text-center p-3 text-white'><p>Copyright © Your Website 2021</p></div>
           </>
    )
}
