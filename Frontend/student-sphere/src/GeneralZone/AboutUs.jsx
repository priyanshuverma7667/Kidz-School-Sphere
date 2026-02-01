import React from 'react'
import Header from '../Common/Header.jsx';
import Navbar from '../Common/Navbar.jsx';
import Footer from '../Common/Footer.jsx';

export default function AboutUs() {
  return (
    <div>
      <Header />
      <Navbar />

      <div className="container my-5">
        <h2 className="text-center text-primary mb-4"> About Kidz Student Sphere</h2>

        <div className="card shadow-sm border-0 p-4 bg-light">
          <p>
            <strong>Kidz Student Sphere</strong> is more than just an educational platform — it’s a vibrant space where young learners 
            discover, imagine, and grow together. We believe that every child has a unique potential waiting to be explored through 
            creativity, technology, and hands-on experiences.
          </p>

          <p>
            Founded with a vision to make learning joyful, we combine modern tools and playful teaching approaches that spark curiosity. 
            Our goal is to turn traditional learning into a fun, interactive, and memorable experience for every student.
          </p>

          <h4 className="text-success mt-4"> Our Story</h4>
          <p>
            The idea behind <strong>Kidz Student Sphere</strong> was born out of a simple thought — education should not feel like a task. 
            It should be something children look forward to every day!  
            What started as a small classroom idea has grown into a digital-friendly platform, helping students learn, share, and explore 
            their passions with the help of technology.
          </p>

          <h4 className="text-warning mt-4">Our Approach</h4>
          <p>
            We focus on <strong>experiential learning</strong> — encouraging kids to learn by doing. Our activities, workshops, and 
            creative lessons help students develop confidence, teamwork, and problem-solving skills.  
            Whether it’s coding, storytelling, science fun, or art, we make every subject exciting and easy to understand.
          </p>

          <h4 className="text-info mt-4"> What Makes Us Different?</h4>
          <ul>
            <li>Balanced blend of fun and learning</li>
            <li>Focus on emotional and social growth</li>
            <li>Friendly environment that promotes curiosity</li>
            <li>Encourages digital literacy from a young age</li>
            <li>Collaborative projects and creative competitions</li>
          </ul>

          <p className="mt-4">
            At <strong>Kidz Student Sphere</strong>, we don’t just teach — we inspire.  
            Our mission is to build a generation of learners who are confident, creative, and ready to explore the world.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
