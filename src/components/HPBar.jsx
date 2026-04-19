export default function HPBar({ current, max, defeated }) {
  const pct = max === 0 ? 0 : (current / max) * 100;
  const cls = defeated ? 'empty' : pct < 35 ? 'low' : pct < 70 ? 'mid' : '';
  return (
    <div className="hp-wrap">
      <div className="hp-top">
        <span>HP</span>
        <span><b>{current}</b> / {max}</span>
      </div>
      <div className="hp-bar">
        <div className={`hp-fill ${cls}`} style={{ width: `${pct}%` }} />
      </div>
      {defeated && max > 0 && <div className="hp-defeated">◈ MONSTER DEFEATED ◈</div>}
      {max === 0 && (
        <div className="hp-defeated" style={{ color: 'var(--ink-3)' }}>
          Sleeping · add a task to wake it
        </div>
      )}
    </div>
  );
}
