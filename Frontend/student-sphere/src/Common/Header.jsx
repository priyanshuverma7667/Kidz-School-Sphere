import React from 'react'
import logo from '../assets/kss1.png';

export default function Header() {
  return (
    <div>
      <div className="container-fluid">
        <div className="row" style={{backgroundColor:'#ffffff'}}>
          <div className="col-sm-3"><img src={logo} style={{ height:'120px', width:'120px'}} /></div>
          <div className="col-sm-6 text-dark text-center h2"><h1 style={{ fontFamily: "cursive",paddingTop:'45px' }}>KIDZ SCHOOL SPHERE</h1></div>
          <div className="col-sm-2"></div>
        </div>
      </div>
    </div>
  )
}
