import React from 'react'
import Header from './Common/Header'
import Navbar from './Common/Navbar'
import Footer from './Common/Footer'
import im1 from './assets/Images/shubi.jpeg';
import im2 from './assets/Images/priyanshu.jpeg';
import im3 from './assets/Images/vandana.jpeg';
import im4 from './assets/Images/saurav.jpeg';
import im5 from './assets/Images/jully.jpeg';
import im6 from './assets/Images/mukta.jpeg';
import im7 from './assets/Images/ayush.jpeg';
import im8 from './assets/Images/shristi.jpeg';
import im9 from './assets/Images/sonu.jpeg';
import im10 from './assets/Images/rahul.jpeg';
import im11 from './assets/Images/ajit.jpeg';
import im12 from './assets/Images/sarim.jpeg'
import im13 from './assets/Images/ashutosh.jpeg'

export default function DeveloperTeam() {
    return (
        <div>
            <Header />
            <Navbar />
            <div className="text-center mt-5"><h4 className='text-dark'>Syntax_squad Team</h4></div>
            <hr className='mx-5' />
            <div className="container-fluid my-3 text-center">
                <div className="row m-5">
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im2} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h6 className="card-title">Priyanshu Kumar Verma</h6>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im9} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Sonu Maurya</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im4} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h6 className="card-title">Saurabh Kumar Singh</h6>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>B.Sc(Physics)</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im10} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Rahul Pandey</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From </p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row m-5">
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im3} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Vandana Kumari</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From Magdh Univerity Bodhgaya,Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im1} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Shubham Priya</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>B.Sc(Maths)</b> From Magdh Univerity Bodhgaya,Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im8} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Shrishti Mishra</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im6} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Mukta Kumari</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row m-5">
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im7} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Ayush Kumar</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im12} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Sarim Khan</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im11} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Ajit Dubey</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From </p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im13} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Kr. Ashutosh</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From V.K.S.Univerity(Ara),Bihar</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row m-5">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4">
                        <div className="card" style={{ width: '14rem' }}>
                            <img src={im5} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Juli Singh</h5>
                                <p className="card-text"><b>MCA</b> From School of Management Science Varanasi,U.P.</p>
                                <p className="card-text"><b>BCA</b> From Mahatma Gandhi Kashi Vidyapith Varanasi U.P.</p>
                                <a href="#" className="btn btn-primary">More Details</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
