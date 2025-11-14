import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Service from './pages/Service';
import About from './pages/About';
import Contact from './pages/Contact';
import Register from './pages/Register';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Error from './pages/Error';

import Logout from './pages/Logout';
import AdminLayout from './layouts/Admin-Layout';
import AdminUser from './pages/AdminUser';
import AdminContacts from './pages/AdminContacts';
import AdminUpdate from './pages/AdminUpdate';

import Footer from './components/Footer';

function App() {
  return (
    <>
    <BrowserRouter>
     
     <Navbar/>
     <Routes>
      
       <Route path='/' element={<Home/>}  />
       <Route path='/about' element={<About/>}  />
       <Route path='/contact' element={<Contact/>}  />
       <Route path='/service' element={<Service/>}  />
       <Route path='/logout' element={<Logout/>}  />

       <Route path='/register' element={<Register/>}  />
       <Route path='/login' element={<Login/>}  /> 
       <Route path='*' element={<Error/>}  /> 

       <Route path='/admin' element={<AdminLayout/>}>
       
       <Route path='users' element={<AdminUser/>} />
       <Route path='contacts' element={<AdminContacts/>} />
       <Route path='user/:id/edit' element={<AdminUpdate />} />

       <Route path='services'  />
         
       </Route>

     </Routes>

     <Footer/>
    
    
    </BrowserRouter>

    
    </>
  )
}

export default App
