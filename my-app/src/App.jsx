import React from 'react';
import './App.css';
import './components/Animations.css';

import Navbar from './components/Navbar';
import Intro from './components/Intro';
import Quote from './components/Quote';
import Projects from './components/Projects';
import Aboutme from './components/Aboutme';
import Contacts from './components/Contacts';
import VantaBackground from "./components/VantaBackground";

function App() {
  return (
    <div className="app">
       <VantaBackground />
      <Navbar />
      <Intro />
      <Quote />
      <Projects />
      <Aboutme/>
      <Contacts />
    </div>

  );
}

export default App;