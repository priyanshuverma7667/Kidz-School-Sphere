import React from 'react'
import pic1 from '../assets/Images/img1.jpg';
import pic2 from '../assets/Images/img2.jpg';
import pic3 from '../assets/Images/img3.jpg';
import pic4 from '../assets/Images/img4.jpg';
import pic5 from '../assets/Images/img5.jpg'

export default function Slider() {
  return (
    <div>
      <div id="carouselExampleIndicators" className="carousel slide">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={0} className="active" aria-current="true" aria-label="Slide 1" />
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={1} aria-label="Slide 2" />
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={2} aria-label="Slide 3" />
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={3} aria-label="Slide 4" />
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={4} aria-label="Slide 5" />
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={pic3} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={pic1} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={pic2} className="d-block w-100" alt="..." />
          </div>
           <div className="carousel-item">
            <img src={pic4} className="d-block w-100" alt="..." />
          </div>
           <div className="carousel-item">
            <img src={pic5} className="d-block w-100" alt="..." />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

    </div>
  )
}
