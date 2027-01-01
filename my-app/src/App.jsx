import React from 'react';
import './App.css';
import './components/Animations.css';

import Navbar from './components/Navbar';
import Intro from './components/Intro';
import Projects from './components/Projects';
import Aboutme from './components/Aboutme';
import Contacts from './components/Contacts';
import TechStrip from './components/TechStrip';
import Skills from './components/Skills';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Intro />
      <TechStrip />
      <Skills/>
      <Projects />
      <Aboutme/>
      <Contacts />
      
    </div>

  );
}

export default App;