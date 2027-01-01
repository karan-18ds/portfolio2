import './TechStrip.css';

const tech = ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs', 'JWT', 'Git'];

export default function TechStrip() {
  return (
    <div className="strip" aria-hidden="true">
      <div className="track">
        {[...tech, ...tech, ...tech, ...tech].map((t, i) => <span key={i}>{t} ✦</span>)}
      </div>
    </div>
  );
}
