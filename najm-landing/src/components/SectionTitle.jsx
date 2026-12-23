import React from 'react';
function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-title${light ? " section-title-light" : ""}`}>
      <p className="eyebrow"><span className="eyebrow-line" /> {kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  );
}

export default SectionTitle;
