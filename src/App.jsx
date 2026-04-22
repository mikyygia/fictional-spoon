import './App.css'
import {Routes, Route} from "react-router-dom";
import NavBar from './components/NavBar';
import Add from './components/Add';
import Home from './components/Home';
import Gallery from './components/Gallery';
import "./App.css";
import { supabase } from './supabaseClient';


function App() {
  return (
    <div className='container'>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/add-crewmates" element={<Add />}/>
        <Route path="/crewmates-gallery" element={<Gallery />}/>
      </Routes>
    </div>
  )
}

export default App
