import { useState } from 'react';
import { DAYS } from '../data/days.js';
import Slime from './Slime.jsx';
import HPBar from './HPBar.jsx';

export default function DailyPanel({ dayKey, setDayKey, todayKey, items, onAdd, onToggle, onEdit, onDelete }) {
  const [val, setVal] = useState('');
  const [hitCount, setHitCount] = useState(0);

  const day = DAYS.find((d) => d.key === dayKey);
  const total = items.length;
  const remaining = items.filter((i) => !i.done).length;
  const defeated = total > 0 && remaining === 0;

  const handleToggle = (id, wasDone) => {
    onToggle(id);
    if (!wasDone) setHitCount((c) => c + 1);
  };

  const submit = (e) => {
    e.preventDefault();
    const v = val.trim();
    if (!v) return;
    onAdd(v);
    setVal('');
  };

  return (
    <div className="daily">
      <div className="daily-head">
        <div className="daily-title">Daily Quests</div>
        <div className="daily-day">{day.long.toUpperCase()}</div>
      </div>

      <div className="days">
        {DAYS.map((d) => (
          <button
            key={d.key}
            className={`day-btn ${dayKey === d.key ? 'active' : ''} ${todayKey === d.key ? 'today' : ''}`}
            onClick={() => setDayKey(d.key)}
          >
            {d.label.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="monster-stage">
        <Slime
          color={day.color}
          hpPct={total === 0 ? 100 : (remaining / total) * 100}
          defeated={defeated}
          hitKey={hitCount}
        />
        <HPBar current={remaining} max={total} defeated={defeated} />
      </div>

      <div className="daily-list-wrap">
        <div className="daily-list">
          {items.map((it) => (
            <div key={it.id} className={`daily-item ${it.done ? 'done' : ''}`}>
              <div
                className={`checkbox ${it.done ? 'checked' : ''}`}
                onClick={() => handleToggle(it.id, it.done)}
              />
              <div
                className="daily-text"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const v = e.currentTarget.textContent.trim();
                  if (v && v !== it.text) onEdit(it.id, v);
                  else e.currentTarget.textContent = it.text;
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
                }}
              >
                {it.text}
              </div>
              <button className="daily-del" onClick={() => onDelete(it.id)} aria-label="Delete">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <div style={{ textAlign: 'center', padding: '14px 0', color: 'var(--ink-3)', fontSize: 12.5 }}>
              No quests today. A peaceful day for the slime.
            </div>
          )}
        </div>
        <form className="daily-add" onSubmit={submit}>
          <div className="daily-add-plus">+</div>
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Add a quest…"
          />
        </form>
      </div>
    </div>
  );
}
