import React from 'react'
import AboutImage from './../assets/images/staff.jpg'
const AboutComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
            <h4 className='text-center pb-5 py-2'>About Us</h4>
            <div className="col-md-5">
                <img src={AboutImage} className="img-fluid" alt="..."></img>
            </div>
            <div className="col-md-5">
                <p style={{textAlign:'justify'}}>Pharmacy technology, is the use of technology to improve how medicines are handled and used. This includes using computers and other tools to manage prescriptions, dispense medications, and ensure patient safety. It helps pharmacies operate more efficiently and accurately, ultimately benefiting both patients and healthcare professionals. </p>
                <button type="button" className="btn btn-outline-danger">Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default AboutComponent