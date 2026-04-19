import { useEffect, useRef, useState } from 'react';

export default function Slime({ color, hpPct, defeated, hitKey }) {
  const [hit, setHit] = useState(false);
  const [hitNums, setHitNums] = useState([]);
  const prevKey = useRef(hitKey);

  useEffect(() => {
    if (hitKey !== prevKey.current && hitKey > 0) {
      setHit(true);
      const id = Date.now();
      const x = 40 + Math.random() * 80;
      setHitNums((n) => [...n, { id, x, delta: '-1' }]);
      const t1 = setTimeout(() => setHit(false), 450);
      const t2 = setTimeout(() => setHitNums((n) => n.filter((h) => h.id !== id)), 900);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
    prevKey.current = hitKey;
  }, [hitKey]);

  const low = hpPct < 35 && hpPct > 0;

  return (
    <div className="monster-wrap">
      <div className="monster-shadow" />
      <div
        className={`slime ${hit ? 'hit' : ''} ${defeated ? 'defeated' : ''} ${low ? 'low' : ''}`}
        style={{ '--slime-color': color }}
      >
        <div className="slime-body" />
        <div className="slime-shine" />
        <div className="slime-cheek left" />
        <div className="slime-cheek right" />
        <div className="slime-eye left" />
        <div className="slime-eye right" />
        <div className="slime-mouth" />
      </div>
      {hitNums.map((n) => (
        <div key={n.id} className="hit-num" style={{ left: n.x, top: 20 }}>{n.delta}</div>
      ))}
    </div>
  );
}
