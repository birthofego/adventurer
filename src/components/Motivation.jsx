import { useEffect, useState } from 'react';
import { MOTIVATIONS } from '../data/motivations.js';

export default function Motivation({ show, name }) {
  const [i, setI] = useState(() => Math.floor(Math.random() * MOTIVATIONS.length));
  const [phase, setPhase] = useState('in');

  useEffect(() => {
    if (!show) return;
    const cycle = setInterval(() => {
      setPhase('out');
      setTimeout(() => {
        setI((prev) => (prev + 1) % MOTIVATIONS.length);
        setPhase('in');
      }, 520);
    }, 6500);
    return () => clearInterval(cycle);
  }, [show]);

  if (!show) return <div style={{ height: 18 }} />;
  const msg = MOTIVATIONS[i].replace(/Adventurer/g, name);
  return (
    <div className={`motivation fade-${phase}`} key={i}>
      <div className="motivation-inner">{msg}</div>
    </div>
  );
}
