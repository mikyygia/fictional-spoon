import './App.css'
import {Routes, Route} from "react-router-dom";
import NavBar from './components/NavBar';
import Home from './components/Home';
import "./App.css";

function App() {
  return (
    <div className='container'>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />}/>
      </Routes>
    </div>
  )
}

export default App
