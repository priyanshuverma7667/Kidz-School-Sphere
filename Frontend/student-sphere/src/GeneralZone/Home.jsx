import React from 'react'
import Header from '../Common/Header.jsx';
import Navbar from '../Common/Navbar.jsx';
import Footer from '../Common/Footer.jsx';
import Slider from '../Common/Slider.jsx';

export default function Home() {
  return (
    <div>
      <Header />
      <Navbar />
      <Slider />
      <div>
        <div className="container mt-4">
          <div className="text-center">
            <h1 className="mb-3">Welcome to Our School</h1>
            <p className="lead">
              "Education is not the learning of facts, but the training of the mind to think." – <b> Albert Einstein</b>
            </p>
          </div>

          <div className="mt-4">
            <h4>About Our Institution</h4>
            <p>
              Our school is committed to shaping the future of young minds through quality education, discipline, and values.
              We provide a nurturing and stimulating environment that encourages academic excellence, creativity, and all-round development.
            </p>
            <p>
              Established with the vision of providing holistic education, our institution blends traditional teaching methods with modern technology
              to ensure students grow intellectually, socially, and emotionally.
            </p>
          </div>

          <div className="mt-4">
            <h4>Our Mission</h4>
            <p>
              To provide quality education that fosters intellectual growth, critical thinking, and moral integrity.
              We aim to develop responsible citizens who contribute positively to society and the nation.
            </p>
          </div>

          <div className="mt-4">
            <h4>Why Choose Us?</h4>
            <ul>
              <li>Qualified and experienced teachers dedicated to student success.</li>
              <li>Smart classrooms and modern learning facilities.</li>
              <li>Focus on extracurricular and co-curricular activities.</li>
              <li>Safe, supportive, and inclusive learning environment.</li>
              <li>Regular parent-teacher interactions and student progress tracking.</li>
            </ul>
          </div>

          <div className="mt-4">
            <h4>Our Vision</h4>
            <p>
              To create a community of lifelong learners who are compassionate, confident, and globally aware.
              We aspire to empower every student to realize their potential and make a meaningful difference in the world.
            </p>
          </div>

          <div className="text-center mt-5">
            <h5>Join us in our journey towards excellence in education.</h5>
            <button className="btn btn-primary mt-3">Explore More</button>
          </div>
        </div>
        <br />
      </div>
      <Footer />
    </div>
  )
}
