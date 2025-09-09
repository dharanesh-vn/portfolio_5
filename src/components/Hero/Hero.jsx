import React, { useState, useEffect } from 'react';
import './Hero.css';
import { personalData } from '../../data/data';

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === personalData.titles[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % personalData.titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 75 : subIndex === personalData.titles[index].length ? 1000 : 150, parseInt(Math.random() * 350)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>{personalData.name}</h1>
        <p>
          {`${personalData.titles[index].substring(0, subIndex)}${blink ? "|" : " "}`}
        </p>
        <div className="hero-socials">
          <a href={personalData.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;