import React from 'react';
import LandingPage from './pages/LandingPage';
import {Routes, Route} from 'react-router-dom'

import './App.css'; // Don't forget to import the CSS
import Shop from './pages/Shop'
import About from './pages/About'
import EditorialPage from './pages/EditorialPage';
import Stores from './pages/Stores';
import Login from './pages/Login';
import SignUp from './pages/SignUp';


function App() {
  return (


 <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/about' element={<About/>} />
        <Route path='/editorial' element={<EditorialPage/>} />
        <Route path='/stores' element={<Stores/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<SignUp/>} />
      </Routes>
    </div>



  );
}

export default App;