import Header from './component/header'
import About from './component/about'
import Contact from './component/contact'
import Footer from './component/footer'
import React from 'react'
import './App.css';
import Form from './component/form';
import Navbar from './component/navbar'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import New from './new';


function App() {
  return (

    <Router>
    <div className="">



      <Navbar/>
      <Routes>
        <Route path='/' element ={<Header/>}/>
        <Route path='/about' element ={<About/>}/>
        <Route path='/contact' element ={<Contact/>}/>
        <Route path='/form' element ={<Form/>}/>
        <Route path='/footer' element ={<Footer/>}/>
       
        <Route path='/new' element ={<New/>}/>
        </Routes>

      <Header/>
      <About/>
      <Contact/>
      <Form/>
      <Footer/>

      
    </div>
    </Router>
);
}

export default App;
