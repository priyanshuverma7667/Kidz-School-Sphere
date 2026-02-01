import React from 'react'
import axios from 'axios';
import Header from '../Common/Header.jsx';
import Navbar from '../Common/Navbar.jsx';
import Footer from '../Common/Footer.jsx';
import { useState } from 'react';

export default function Enquiry() {
  const [sname, setsname] = useState()
  const [semail, setsemail] = useState()
  const [smobile, setsmobile] = useState()
  const [smessage,setsmessage] = useState()

  const studentenquiry = (e) => {
          e.preventDefault();
          axios.post('http://localhost:5000/enquirystudent/', { sname,semail,smobile,smessage }).then(response => alert("Student enquiry sent Successfully.")).catch((err => alert("Student  enquiry not sent. " + err)));
      }

  return (
    <div>
      <Header />
      <Navbar />

      <div className="container my-5">
        <h2 className="text-center text-primary mb-4">Make an Enquiry</h2>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4 bg-light">
              <form onSubmit={studentenquiry}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" placeholder="Your Name" onChange={(sn) => setsname(sn.target.value)} />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" placeholder="Your Email" onChange={(se) => setsemail(se.target.value)}/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input type="number" className="form-control" placeholder="Your Phone Number" onChange={(sm) => setsmobile(sm.target.value)}/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Message / Query</label>
                  <textarea className="form-control" rows="4" placeholder="Write your enquiry here" onChange={(sms) => setsmessage(sms.target.value)}></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100">Submit Enquiry</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
