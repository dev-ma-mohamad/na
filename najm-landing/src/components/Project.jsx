import React from 'react';
import SectionTitle from "./SectionTitle.jsx";

const projectPoints = [
  "Vite + React",
  "JSX & props",
  "CSS responsive",
  "Livraison GitHub"
];

function Project() {
  return (
    <section className="project section-space" id="projet">
      <div className="container project-grid">
        <div className="project-copy">
          <SectionTitle
            kicker="PROJET DU SPRINT 02"
            title="Une landing page en React."
            text="Votre mission : construire une page claire, responsive et composée de blocs réutilisables."
            light
          />
          <ul className="project-points">
            {projectPoints.map((point) => (
              <li key={point}><span aria-hidden="true">✓</span>{point}</li>
            ))}
          </ul>
        </div>

        <div className="code-card" aria-label="Exemple de structure React">
          <div className="code-card-header">
            <span>APP.JSX</span>
            <div className="window-dots"><i /><i /><i /></div>
          </div>
          <pre><code><span className="code-purple">function</span> <span className="code-yellow">App</span>() {"{"}
{"\n"}  <span className="code-purple">return</span> (
{"\n"}    &lt;<span className="code-blue">main</span>&gt;
{"\n"}      &lt;<span className="code-green">Header</span> /&gt;
{"\n"}      &lt;<span className="code-green">Hero</span> /&gt;
{"\n"}      &lt;<span className="code-green">Program</span> /&gt;
{"\n"}      &lt;<span className="code-green">Project</span> /&gt;
{"\n"}    &lt;/<span className="code-blue">main</span>&gt;
{"\n"}  );
{"\n"}{"}"}</code></pre>
          <div className="code-card-footer"><span className="code-live-dot" /> Composants réutilisables <span>React</span></div>
        </div>
      </div>
    </section>
  );
}

export default Project;
