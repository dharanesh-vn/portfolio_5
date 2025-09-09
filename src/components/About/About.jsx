import React from 'react';
import './About.css';
import { personalData } from '../../data/data';

const About = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-card">
        <p>{personalData.aboutMe}</p>
      </div>
    </section>
  );
};

export default About;