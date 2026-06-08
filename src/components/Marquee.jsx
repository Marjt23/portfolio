import './Marquee.css';

const ITEMS = ['App Design', 'Website Design', 'Dashboard Design', 'Wireframing'];

export default function Marquee() {
  // Duplicate items 4 times so the loop feels truly infinite
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <section className="marquee-ribbon">
      <div className="marquee-track">
        {repeated.map((label, i) => (
          <div className="marquee-item" key={i}>
            <span>{label}</span>
            <span className="marquee-star">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
