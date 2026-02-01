import React from 'react'
import Header from '../Common/Header.jsx';
import Navbar from '../Common/Navbar.jsx';
import Footer from '../Common/Footer.jsx';

export default function Facility() {
  return (
    <div>
      <Header />
      <Navbar />

      <div className="container my-5">
        <h2 className="text-center text-primary mb-4"> <i class="bi text-warning bi-stars"></i> Our Facilities <i class="bi text-warning bi-stars"></i></h2>
        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-light">
              <h5><i class="bi bi-palette"></i> Creative Learning Spaces</h5>
              <p>Colorful classrooms designed to inspire curiosity and imagination.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-warning-subtle">
              <h5><i class="bi bi-book-half"></i> Smart Classrooms</h5>
              <p>Interactive boards and multimedia tools for engaging learning experiences.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-info-subtle">
              <h5><i class="bi bi-puzzle"></i> Activity Zone</h5>
              <p>Fun games, puzzles, and creative workshops to build teamwork and confidence.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-success-subtle">
              <h5><i class="bi bi-person-arms-up"></i> Sports & Fitness</h5>
              <p>Indoor and outdoor sports to keep children active and strong.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-danger-subtle">
              <h5><i class="bi bi-fork-knife"></i> Healthy Meals</h5>
              <p>Nutritious snacks and meals prepared with care for growing kids.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-primary-subtle">
              <h5><i class="bi bi-person-rolodex"></i> Qualified Teachers</h5>
              <p>Experienced and caring educators who make every child feel special.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-secondary-subtle">
              <h5><i class="bi bi-heart-pulse"></i> Health & Safety</h5>
              <p>Regular health checkups, clean classrooms, and a safe learning environment.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-info-subtle">
              <h5><i class="bi bi-laptop"></i> Computer Lab</h5>
              <p>Basic computer training to introduce kids to technology in a fun way.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-warning-subtle">
              <h5><i class="bi bi-apple-music"></i> Music & Dance Room</h5>
              <p>Music, singing, and dance sessions to develop creativity and confidence.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 text-center p-3 bg-success-subtle">
              <h5><i class="bi bi-tree-fill"></i> Outdoor Play Area</h5>
              <p>Safe and joyful playground with swings and slides for fun learning.</p>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}
