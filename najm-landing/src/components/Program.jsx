import React from 'react';
import SectionTitle from "./SectionTitle.jsx";
import FeatureCard from "./FeatureCard.jsx";
import program from "../data/program.js";

function Program() {
  return (
    <section className="program section-space" id="programme">
      <div className="container">
        <SectionTitle
          kicker="LE PROGRAMME"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />
        <div className="feature-grid">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Program;
