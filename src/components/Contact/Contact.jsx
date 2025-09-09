import React from 'react';
import './Contact.css';
import { personalData } from '../../data/data';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <div className="contact-card">
        <p>Email: <a href={`mailto:${personalData.email}`}>{personalData.email}</a></p>
        <p>Phone: {personalData.phone}</p>
        <p>Location: {personalData.location}</p>
      </div>
    </section>
  );
};

export default Contact;