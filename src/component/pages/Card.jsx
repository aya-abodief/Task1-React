import React from 'react'

export default function Card({img}) {
    return (
        <>
            <div className="inner bg-black position-relative rounded-3">
                <img src={img} alt="" className='w-100 rounded-3 ' />
                <div className="layer position-absolute top-0 end-0 start-0 bottom-0 rounded-3 d-flex justify-content-center align-items-center">
                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
            </div>
        </>
    )
}
