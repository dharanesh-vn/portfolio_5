import React from 'react';
import './Extracurricular.css';
import { extracurricularData } from '../../data/data';

const Extracurricular = () => {
  return (
    <section id="extracurricular" className="extracurricular">
      <h2>Extracurricular Activities</h2>
      <div className="extracurricular-container">
        {extracurricularData.map((item, index) => (
          <div className="extracurricular-card" key={index}>
            <p>{item.activity}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Extracurricular;