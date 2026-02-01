import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Header from '../Common/Header';

export default function ManageEnquiry() {
  const [apidata, setapidata] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/studenquiry").then(resp => setapidata(resp.data)).catch(err => alert("Oops....! Error in studenquiry" + err))
  }, [])


  return (
    <div>
      <Header/>
      <div className="container-fluid mt-4">
        <div className="row">
          <div className="col-sm-4"></div>
          <div className="col-sm-4"><h3 className="bg-danger text-light text-center p-2">Manage Enquiry</h3></div>
          <div className="col-sm-4"></div>
        </div>
        <div className="row">
          <div className="col-sm-2"></div>
          <div className="col-sm-8">
            <div className="table-responsive">
              <table className="table table-striped table-bordered text-center align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Enquiry for</th>
                  </tr>
                </thead>
                <tbody>
                  {apidata.map((ele, indx) => (
                    <tr key={indx}>
                      <td>{ele.sname}</td>
                      <td>{ele.semail}</td>
                      <td>{ele.smobile}</td>
                      <td>{ele.smessage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
          <div className="col-sm-2"></div>
        </div>
      </div>
    </div>
  )
}
