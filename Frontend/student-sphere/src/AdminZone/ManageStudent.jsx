import React from 'react'

import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom'
import Header from '../Common/Header';

export default function ManageStudent() {
  const [apidata, setapidata] = useState([]);
    useEffect(() => {
      axios.get("http://localhost:5000/mngstudentrecord").then(resp => setapidata(resp.data)).catch(err => alert("Oops....! Error in mngstudentrecord"+err))
    }, [])

  // API to delete student record

  const handleDelete=(id)=>{
    
    axios.delete("http://localhost:5000/deletestudrecord/"+id).then(res=>{alert("Record deleted Successfully...!!")
      axios.get("http://localhost:5000/mngstudentrecord").then(resp=>setapidata(resp.data)).catch(err=>alert("Oops...! Error aa gya. "+err))
    }).catch(err=>console.log("Record not deleted "+err))
  }


  return (
    <div>
      <Header/>
      <div className="container-fluid mt-4">
        <div className="row">
          <div className="col-sm-4"></div>
          <div className="col-sm-4"><h3 className="bg-danger text-light text-center p-2">Manage Students Records</h3></div>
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
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Class</th>
                    <th>Mobile</th>
                    <th>Email</th>
                    <th>Update</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {apidata.map((ele,indx) => (
                    <tr key={indx}>
                      <td>{ele.sname}</td>
                      <td>{ele.sage}</td>
                      <td>{ele.sgender}</td>
                      <td>{ele.sclass}</td>
                      <td>{ele.smobile}</td>
                      <td>{ele.semail}</td>
                      <td><Link to={`/updaterecord/${ele._id}`} className='btn btn-success'>Update</Link></td>
                    <td><input type="button" value="dlt" className='btn btn-danger' onClick={()=>handleDelete(ele._id)} />
                    </td>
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
