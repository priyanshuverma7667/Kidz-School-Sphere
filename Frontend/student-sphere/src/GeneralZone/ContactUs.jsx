import React from 'react'
import Header from '../Common/Header.jsx';
import Navbar from '../Common/Navbar.jsx';
import Footer from '../Common/Footer.jsx';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';


export default function ContactUs() {
    return (
        <div>
            <Header />
            <Navbar />

            <div className="container my-5">
                <h2 className="text-center text-primary mb-4"><i class="bi bi-person-lines-fill"></i> Contact Us</h2>

                <div className="row">
                    {/* Contact Details */}
                    <div className="col-md-5 mb-4">
                        <div className="card shadow-sm border-0 p-4 bg-light">
                            <h5 className="mb-3">Get in Touch</h5>
                            <p>We’d love to hear from you! Reach out for admissions, queries, or feedback.</p>

                            <p><strong>Address:</strong> 123 Noida sector-15,Delhi</p>
                            <p><strong>Phone:</strong> +91 9876543210</p>
                            <p><strong>Email:</strong> kidz@studentsphere.edu.in</p>

                            <p><strong>Follow Us:</strong></p>
                            <div className="d-flex gap-3">
                                <Link to="/facebook">Facebook</Link>
                                <Link to="/instagram">Instagram</Link>
                                <Link to="/twitter">Twitter</Link>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-md-7">
                        <div className="card shadow-sm border-0 p-4 bg-light">
                            <h5 className="mb-3">Send a Message</h5>
                            <form>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input type="text" className="form-control" placeholder="Your Name" />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-control" placeholder="Your Email" />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Message</label>
                                    <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary">Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid mb-5">
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8">
                         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7007.175783118048!2d77.30518663819025!3d28.58213527414262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45e3eccb8a7%3A0xd5eb60e62b19e6ba!2sSector%2015%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1760604955803!5m2!1sen!2sin" width={800} height={250} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                    </div>
                    <div className="col-sm-2"></div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
