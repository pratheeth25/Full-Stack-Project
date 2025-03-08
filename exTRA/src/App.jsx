import React from 'react';
import {Routes,Route, Navigate, Router} from 'react-router-dom'
import Mainpg from './pages/Mainpg';
import Tripspg from './pages/Tripspg';
import Navbar from './components/Navbar';
import Explore from './pages/Explore';
import Footer from './components/Footer';
import TripsPg1 from './pages/TripsPg1';
import Loginpg from './pages/Loginpg';
import Register from './pages/Register';
import UserPg from './pages/userPg';
import { AuthContextProvider } from './context/auContext';
import AdminRegpg from './pages/AdminRegpg';
import AdminPg from './pages/AdminPg';
import CreateTripPg from './pages/CreateTripPg';
import CreateExpPg from './pages/CreateExpPg';
import ContactPg from './pages/ContactPg';
import BookNow from './pages/BookNow';
function App() {
  return (
    <>
    <AuthContextProvider>
    <Navbar/>
    </AuthContextProvider>
      
      <Routes>
        <Route path='/' element={<Navigate to='/Home'/>}/>
        <Route path='/Home' element={<Mainpg/>}/>
        <Route path='/trips' element={<Tripspg/>}/>
        <Route path='/Explore' element={<Explore/>} />
        <Route path='/Explore/:id' element={<TripsPg1/>}/>
        <Route path='/contact' element={<ContactPg/>}/>
      
        
      </Routes> 
      <AuthContextProvider>
        <Routes>
          <Route path='/Login' element={<Loginpg/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/User' element={<UserPg/>}/>
        <Route path='/admin/reg' element={<AdminRegpg/>}/>
        <Route path='/admin' element={<AdminPg/>}/>
        <Route path='admin/createTrip' element={<CreateTripPg/>}/>
        <Route path='admin/createExplore' element={<CreateExpPg/>}/>
        <Route path='/trips/book-now' element={<BookNow/>}/>
          </Routes>
      </AuthContextProvider>
      <Footer/>
      
    </>
  )
}

export default App;