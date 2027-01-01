import React from 'react';
import './Intro.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const socials = [
  ['LinkedIn', 'fa-brands fa-linkedin', 'https://www.linkedin.com/in/karan-mahapadi-1475092a0/'],
  ['Email', 'fa-solid fa-envelope', 'mailto:mahapadikaran@gmail.com'],
  ['GitHub', 'fa-brands fa-github', 'https://github.com/karan-18ds'],
];

const Intro = () => {
  const [sidebarRef, sidebarVisible] = useScrollAnimation();
  const [textRef, textVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation();

  return (
    <div className="intro-main">
      <div className="intro-orb" aria-hidden="true" />

      <div ref={sidebarRef} className={`intro-sidebar ${sidebarVisible ? 'animate-fade-in-left' : ''}`}>
        {socials.map(([label, icon, href]) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            <i className={icon}></i>
          </a>
        ))}
      </div>

      <div className="intro-section">
        <div ref={textRef} className={`intro-text ${textVisible ? 'animate-fade-in-up' : ''}`}>
          <p className="intro-welcome">Welcome to my portfolio</p>
          <h1>
            Hi, I'm Karan Mahapadi
            <span className="intro-gradient">I'm a Fullstack Developer</span>
          </h1>
          <p className="intro-copy">
            Working with MongoDB, Express, React and Node.js to turn ideas into fast, usable products.
          </p>
        </div>

        <div ref={imageRef} className={`intro-photo ${imageVisible ? 'animate-fade-in-right' : ''}`}>
          <div className="intro-frame">
            <img src="/karan.jpeg" alt="Karan Mahapadi" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;