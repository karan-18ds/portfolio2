import './Skills.css';

const skills = [
  ['MongoDB', 'Schema design, Mongoose, aggregation'],
  ['Express', 'REST APIs, middleware, authentication'],
  ['React', 'Components, hooks, routing, state'],
  ['Node.js', 'Server logic, async work, deployment'],
];

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2>Skills</h2>
      <div className="row">
        {skills.map(([name, text]) => (
          <div key={name} className="skill"><h3>{name}</h3><p className="muted">{text}</p></div>
        ))}
      </div>
    </section>
  );
}
