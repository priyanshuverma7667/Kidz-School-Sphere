// import React from 'react'

// export default function Footer() {
//   return (
//     <div>
//       <footer className="bg-dark text-light  text-center py-3">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-sm-4">SOCIAL MEDIA</div>
//             <div className="col-sm-4">Quick links</div>
//             <div className="col-sm-4">OUR TEAM</div>
//           </div>
//         </div>
//         <br />
//         <div>

//           <p className="mb-0">© 2025 School Sphere</p>
//           <p className="mb-0">Designed by Syntax_Squad Team</p>

//         </div>
//       </footer>
//     </div>

//   )
// }

import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function SchoolFooter() {
  return (
    <footer className="school-footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h3>🏫 KIDZ School Sphere</h3>
          <p>
            Dedicated to nurturing young minds with knowledge, creativity, and moral values.
            We believe in learning beyond books and shaping future leaders. ✨
          </p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/facility">Our Facility</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/admission">Admissions</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>📍 123 Noida sector-15,Delhi</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 kidz@schoolsphere.edu.in</p>

          <div className="social-links">
            <div className="d-flex gap-3">
              <Link to="https://facebook.com" target="_blank" rel="noreferrer" className="facebook">
                <FaFacebookF />
              </Link>
              <Link to="https://instagram.com" target="_blank" rel="noreferrer" className="instagram">
                <FaInstagram />
              </Link>
              <Link to="https://twitter.com" target="_blank" rel="noreferrer" className="twitter">
                <FaTwitter />
              </Link>
              <Link to="https://youtube.com" target="_blank" rel="noreferrer" className="youtube">
                <FaYoutube />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Bright Future Public School | Designed with <Link to='/developer' className="link text-light bold">Sytnax-Squad-Team</Link>
      </div>
    </footer>
  );
}