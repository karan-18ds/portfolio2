import React from 'react';
import './Contacts.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Contacts = () => {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation();
  const [footerRef, footerVisible] = useScrollAnimation();

  return (
    <section id="contacts" className="contacts">
      <div className="contacts-wrapper">
        <div ref={leftRef} className={`contacts-left ${leftVisible ? 'animate-fade-in-left' : ''}`}>
          <h2 className="contacts-eyebrow"><span className="slash">/</span>contacts</h2>
          <p className="contacts-subtitle">Who am i?</p>

          <p className="contacts-copy">
            I'm interested in freelance opportunities. However, if you have other
            request or question, don't hesitate to contact me.
          </p>

          <h3 className="contacts-media-title">#all-media</h3>

          <div className="contacts-media">
            <a className="media-item hover-scale" href="https://x.com/" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-x-twitter" aria-hidden="true"></i> @karanmahapadi
            </a>
            <a className="media-item hover-scale" href="" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-github" aria-hidden="true"></i> @karan-18ds
            </a>
          </div>
        </div>

        <div ref={rightRef} className={`contacts-right ${rightVisible ? 'animate-fade-in-right' : ''}`}>
          <div className="contact-card hover-lift">
            <div className="card-title">Support me here</div>
            <div className="card-value">8356039593</div>
          </div>

          <div className="contact-card hover-lift">
            <div className="card-title">Message me here</div>
            <div className="card-row">
              <i className="fa-brands fa-discord" aria-hidden="true"></i>
              <span></span>
            </div>
            <div className="card-row">
              <i className="fa-regular fa-envelope" aria-hidden="true"></i>
              <span>mahapadikaran@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      <footer ref={footerRef} className={`contacts-footer ${footerVisible ? 'animate-fade-in-up' : ''}`}>
        <p>© Copyright 2025. Made by Karan Mahapadi</p>
      </footer>
    </section>
  );
};

export default Contacts;


