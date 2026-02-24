import { useState } from 'react';
import './App.css';
import Header from './components/header';
import Master from './components/master';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';



function App() {
  return (
     <Router>


    <div className="container">
      <Header />
      <Master />
      <Footer />
    </div>

      </Router>
  );

}

export default App;
