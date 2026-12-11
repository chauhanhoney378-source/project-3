import {  Routes , Route } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Collections from './components/Collections'
import Cart from './components/Cart'
import Navbar from './components/Navbar'

import Category from './components/Category'
import Coreluxury from './components/Coreluxury'
import Highend from './components/Highend'


import Contact from './components/Contact'
import './App.css'



function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path='/collection' element={<Collections />} />
      <Route path='/Cart/:id' element={<Cart />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/category" element={<Category />}>
      <Route path="coreluxury" element={<Coreluxury />} />
      <Route path="highend" element={<Highend/>} />

      </Route>






      </Routes>

      
      
    </>
  )
}

export default App
