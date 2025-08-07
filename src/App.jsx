import { useState } from 'react'
import './app.css'
import About from'./About';
import Home from'./Home';
import Services from'./Services';
import {BrowserRouter,Routes,Route} from 'react-router-dom'

function App(){
  return(
    <>
    <header className='Header'>

    <a href="/">Home</a>
    <a href="/About">About</a>
    <a href="/Services">Services</a>

    </header>

    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/services' element={<Services/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
