import React from 'react';
import LandingPage from './pages/LandingPage';
import {Routes, Route} from 'react-router-dom'

import './App.css'; // Don't forget to import the CSS
import Shop from './pages/Shop'
import About from './pages/About'
import EditorialPage from './pages/EditorialPage';


function App() {
  return (


 <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/about' element={<About/>} />
        <Route path='/editorial' element={<EditorialPage/>} />
      </Routes>
    </div>



  );
}

export default App;