import './App.css'
import {Routes, Route} from "react-router-dom";
import NavBar from './components/NavBar';
import Add from './components/Add';
import Home from './components/Home';
import Gallery from './components/Gallery';
import "./App.css";
import { supabase } from './supabaseClient';
import CrewmateDetails from './components/CrewmateDetails';
import { useState } from 'react';

function App() {
  const [current, setCurrent] = useState("home");

  return (
    <div className='container'>
      <NavBar page={current}/>
      
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/add-crewmates" element={<Add />}/>
        <Route path="/crewmates-gallery" element={<Gallery />}/>
        <Route path='/crewmates/:id' element={<CrewmateDetails />}></Route>
      </Routes>
    </div>
  )
}

export default App
