import React from 'react';
import './Aboutme.css';
import Galaxy from './Galaxy.jsx';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Aboutme = () => {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation();

  return (
    <div id="aboutme" className="aboutme">
      <div className="aboutme-wrapper">
        <div ref={leftRef} className={`aboutme-left ${leftVisible ? 'animate-fade-in-left' : ''}`}>
          <h2 className="aboutme-eyebrow"><span className="slash">/</span>about-me</h2>
          <p className="aboutme-subtitle">Who am i?</p>

          <p className="aboutme-copy">
            Hello, i'm Karan! I'm a passionate web developer with experience in building
            dynamic and user-friendly applications. I specialize in React.js for frontend
            development and Node.js & Python for backend solutions. I enjoy creating
            efficient, scalable, and visually appealing websites and applications.
          </p>

          <p className="aboutme-copy">
            Beyond development, I actively participate in hackathons, where I collaborate
            with teams to solve real‑world problems, experiment with new technologies, and
            push my creativity to the next level. I'm always eager to learn new
            technologies and take on exciting challenges. Let's build something amazing
            together!
          </p>
        </div>

        <div ref={rightRef} className={`aboutme-right ${rightVisible ? 'animate-fade-in-right' : ''}`}>
          <div className="dots dots-left animate-float" aria-hidden="true" />
          <Galaxy className="aboutme-photo hover-lift" />
          <div className="dots dots-right animate-float stagger-2" aria-hidden="true" />
          <span className="photo-underline" aria-hidden="true" />
        </div>
      </div>

      {/* Achievements & Certificates moved below About Me content, above Contacts */}
      <div className="aboutme-sections">
        <div className="aboutme-card">
          <h3 className="aboutme-card-title">Skills</h3>
          <ul className="aboutme-list">
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                Hack To Crack 2025 - Participated in the hackathon 
               
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                MERN Stack Developer
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                Social Media Manager Intern At Lursell 
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                Python Development
              </span>
            </li>
          </ul>
        </div>

        <div className="aboutme-card">
          <h3 className="aboutme-card-title">Certificates</h3>
          <ul className="aboutme-list">
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                Hack To Crack 2025 Certification — <a href="/certificates/hacktocrack.jpeg" target="_blank" rel="noreferrer">View credential</a>
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                MERN Stack Developer Certification — <a href="/certificates/MERN.jpeg" target="_blank" rel="noreferrer">View credential</a>
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                SMM Intern At Lursell — <a href="/certificates/Karan Mahapadi.png" target="_blank" rel="noreferrer">View credential</a>
              </span>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <span>
                Python Development— <a href="/certificates/PythonCompletion.pdf" target="_blank" rel="noreferrer">View credential</a>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Aboutme;
