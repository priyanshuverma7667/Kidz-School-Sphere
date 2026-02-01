import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './GeneralZone/Home.jsx';
import AboutUs from './GeneralZone/AboutUs.jsx';
import Facility from './GeneralZone/Facility.jsx';
import ContactUs from './GeneralZone/ContactUs.jsx';
import Enquiry from './GeneralZone/Enquiry.jsx';
import Admin from './Admin.jsx';
import DeveloperTeam from './DeveloperTeam.jsx';
import ManageEnquiry from './AdminZone/ManageEnquiry.jsx'
import ManageStudent from './AdminZone/ManageStudent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/facility' element={<Facility/>}/>
      <Route path='/about' element={<AboutUs/>}/>
      <Route path='/enquiry' element={<Enquiry/>}/>
      <Route path='/contact' element={<ContactUs/>}/>
      <Route path='/admin' element={<Admin/>} />
      <Route path='/developer' element={<DeveloperTeam/>}/>
      <Route path='/manageenquiry' element={<ManageEnquiry/>}/>
      <Route path='/managestudent' element={<ManageStudent/>}/>
     </Routes>
    </BrowserRouter>
  </StrictMode>,
)
