import React from 'react'
import { Link } from 'react-router-dom'
// import Enquiries from './Enquiries'
import Registration from './Registration'

export default function Navbar() {
  return (
    <div>
      <div className="container-fluid" style={{background:'#14375c'}}>
        <div className="row">
          <div className="col-sm-3"></div>
          <div className="col-sm-6">
            <nav className="navbar navbar-expand-lg h6">
              <div className="container-fluid justify-content-center ">
                {/* <a className="navbar-brand" href="#">Navbar</a> */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      {/* <a className="nav-link active" aria-current="page" href="/">Home</a> */}
                      <Link to='/' className='nav-link text-light mx-3'>Home</Link>
                    </li>
                    <li className="nav-item">
                      {/* <a className="nav-link" href="#">Gallery</a> */}
                      <Link to='/facility' className='nav-link text-light mx-3'>Facility</Link>
                    </li>
                    <li className="nav-item">
                      {/* <a className="nav-link" href="#">About Us</a> */}
                      <Link to='/about' className='nav-link text-light mx-3'>About Us</Link>
                    </li>
                    <li className="nav-item">
                      {/* <a className="nav-link" href="#">Contact Us</a> */}
                      <Link to='/contact' className='nav-link text-light mx-3'>Contact Us</Link>
                    </li>
                    <li className="nav-item">
                      {/* <a className="nav-link" href="#">Contact Us</a> */}
                      <Link to='/enquiry' className='nav-link text-light mx-3'>Enquiry</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>

          </div>
          <div className="col-sm-3 pt-2"><Registration /></div>
        </div>
      </div>
    </div>
  )
}
