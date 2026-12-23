import React from 'react';
function CTA({ title, text, email }) {
  return (
    <section className="cta-section section-space" id="contact">
      <div className="container">
        <div className="cta-panel">
          <span className="cta-orbit cta-orbit-left" aria-hidden="true" />
          <span className="cta-orbit cta-orbit-right" aria-hidden="true" />
          <p className="eyebrow cta-eyebrow">PRÊT À PASSER À L’ACTION ?</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <a className="button button-dark" href={`mailto:${email}`}>Rejoindre la formation <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
