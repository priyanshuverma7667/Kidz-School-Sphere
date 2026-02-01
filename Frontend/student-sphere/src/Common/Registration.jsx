import React from 'react'
import axios from 'axios'
import { useState } from 'react'

export default function Registration() {
    const [sname, setsname] = useState()
    const [sage, setsage] = useState()
    const [sgender, setsgender] = useState()
    const [sclass,setsclass] = useState()
    const [smobile, setsmobile] = useState()
    const [semail, setsemail] = useState()

    const studentregistered = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/registerstudent/', {sname,sage,sgender,sclass,smobile,semail }).then(response => alert("Student Registered Successfully.")).catch((err => alert("Student record not ." + err)));
    }

    return (
        <div>
            <div>
                {/* Button trigger modal */}
                <button type="button" className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#exampleModal">
                    Admision open
                </button>
                {/* Modal */}
                <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-5 text-primary" id="exampleModalLabel">Register Yourself</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                            </div>
                            <div className="modal-body">
                                <h4 className="text-center text-danger p-3">New Student</h4>
                                <form onSubmit={studentregistered}>
                                    <input type="text" placeholder="Enter name" className='form-control' onChange={(sn) => setsname(sn.target.value)} />
                                    <br />
                                    <input type="number" placeholder="Enter age" className="form-control" onChange={(sa) => setsage(sa.target.value)} />
                                    <br />
                                    <input type="text" placeholder="Enter gender" className='form-control' onChange={(sg) => setsgender(sg.target.value)} />
                                    <br />
                                    <input type="text" placeholder="Applied for class " className='form-control' onChange={(sc) => setsclass(sc.target.value)} />
                                    <br />
                                    <input type="text" placeholder="Enter contact(+91 7667040788)" className='form-control' onChange={(sm) => setsmobile(sm.target.value)} />
                                    <br />
                                    <input type="email" placeholder="Enter email" className='form-control' onChange={(se) => setsemail(se.target.value)} />
                                    <br />
                                    <button type="submit" className="btn btn-success">Register</button>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
