import React from 'react'
import { Link } from 'react-router-dom'
import Header from './Common/Header'
import Navbar from './Common/Navbar'
export default function Admin() {
  return (
    <div>
      <Header/>
      <Navbar/>
      <div className="container-fluid mt-4">
        <div className="row">
          <div className="col-sm-4"></div>
          <div className="col-sm-4"><h1 className='text-danger text-center'>Admin Portal</h1></div>
          <div className="col-sm-4"></div>
        </div>
        <div className="row my-5">
          <div className="col-sm-4"></div>
          <div className="col-sm-4">
            <Link to={'/manageenquiry'}><input type="button" value="ManageEnquiry" className='btn btn-success mx-5' /></Link>
            <Link to={'/managestudent'}><input type="button" value="ManageStudent" className='btn btn-success' /></Link></div>
          <div className="col-sm-4"></div>
        </div>

      </div>

    </div>
  )
}
