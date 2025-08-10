import React from 'react'
import { Link } from 'react-router'

const FooterContent = () => {
  return (
    <div>
        <div className="row bg-success justify-content-evenly p-5">
            <div className="col-md-3 text-white   ">
                <h6>Pharmora Technologies</h6>
                <p>Pharmora deals with medicine and their safe use. It helps treat illness and improve health.</p>
            </div>
            <div className="col-md-3 text-white   ">
                <h6>Important Links</h6>
                <Link to={'/'} className='text-decoration-none text-white ' style={{display:'block'}}>Home</Link>
                <Link to={'/services'} className='text-decoration-none text-white  ' style={{display:'block'}}>Services</Link>
                <Link to={'/about'} className='text-decoration-none text-white  ' style={{display:'block'}}>About</Link>
                <Link to={'/contact'} className='text-decoration-none text-white  ' style={{display:'block'}}>Contact</Link>
            </div>
            <div className="col-md-3 text-white  ">
                <h6>Address</h6>
                <p>Pharmora Technologies S No 19 & 56,17th Main,6th Cross, Muneshwara Block, Banashankari, Bengaluru, Karnataka 560026</p>
                <i className="bi bi-telephone-inbound"></i>
                <span>: 711-802-050-635</span>
            </div>
        </div>
    </div>
  )
}

export default FooterContent