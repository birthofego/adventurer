import { useEffect, useRef } from 'react';

export default function Tweaks({ open, onClose, tweaks, setTweak }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target) && !e.target.closest('.gear-btn')) {
        onClose();
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const id = setTimeout(() => document.addEventListener('mousedown', onDoc), 0);
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(id);
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="tweaks open" ref={panelRef}>
      <h3>Tweaks</h3>
      <div className="tweak-row">
        <label>Adventurer name</label>
        <input
          type="text"
          value={tweaks.adventurerName}
          onChange={(e) => setTweak({ adventurerName: e.target.value || 'Adventurer' })}
          style={{ width: 110 }}
        />
      </div>
      <div className="tweak-row">
        <label>Show motivation</label>
        <div
          className={`switch ${tweaks.showMotivation ? 'on' : ''}`}
          onClick={() => setTweak({ showMotivation: !tweaks.showMotivation })}
        />
      </div>
      <div className="tweak-row">
        <label>Board density</label>
        <select
          value={tweaks.boardDensity}
          onChange={(e) => setTweak({ boardDensity: e.target.value })}
        >
          <option value="cozy">Cozy</option>
          <option value="compact">Compact</option>
        </select>
      </div>
    </div>
  );
}
