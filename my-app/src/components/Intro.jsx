import React from 'react';
import './Intro.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Intro = () => {
  const [sidebarRef, sidebarVisible] = useScrollAnimation();
  const [textRef, textVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation();

  return (
    <div className="intro-main">
      <div ref={sidebarRef} className={`intro-sidebar ${sidebarVisible ? 'animate-fade-in-left' : ''}`}>
        <a href="https://www.linkedin.com/in/karan-mahapadi-1475092a0/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover-scale">
          <i className="fa-brands fa-linkedin"></i>
        </a>
        <a href="mailto:mahapadikaran@gmail.com" aria-label="Email" className="hover-scale">
          <i className="fa-solid fa-envelope"></i>
        </a>
        <a href="https://github.com/karan-18ds" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover-scale">
          <i className="fa-brands fa-github"></i>
        </a>
      </div>
      <div className="intro-section">
        <div ref={textRef} className={`intro-text ${textVisible ? 'animate-fade-in-up' : ''}`}>
          
           <h1>
            <span className="highlight-main typing-animation">Welcome To My Portfolio </span>
          </h1>

          <h1>
            Hi, I'm Karan Mahapadi <span className="highlight-main">I'm Fullstack Developer</span>
          </h1>
          
        </div>
        <div ref={imageRef} className={`intro-image-badge ${imageVisible ? 'animate-fade-in-right' : ''}`}>
          <div className="intro-image hover-lift">
            <img src="/src/components/karan.jpeg" alt="intro" />
          </div>
          <div className="intro-badge hover-glow">
            <span className="badge-dot animate-pulse"></span>
            Currently Focusing on <span className="badge-project">Python Development</span>
          </div>
        </div>
            <div className="thoughts">
               <h2></h2>
            </div>
          
      </div>
    </div>
  );
};

export default Intro;