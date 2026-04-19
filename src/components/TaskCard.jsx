import { useEffect, useRef, useState } from 'react';
import { fmtDue, toLocalInput, fromLocalInput } from '../lib/time.js';

export default function TaskCard({ task, onToggle, onEdit, onDelete, onSetDue, onDragStart, onDragEnd, density }) {
  const [dateOpen, setDateOpen] = useState(false);
  const titleRef = useRef(null);
  const popRef = useRef(null);
  const due = fmtDue(task.due);
  const { d, t } = toLocalInput(task.due);
  const [dVal, setDVal] = useState(d);
  const [tVal, setTVal] = useState(t || '09:00');

  useEffect(() => {
    const { d, t } = toLocalInput(task.due);
    setDVal(d);
    setTVal(t || '09:00');
  }, [task.due]);

  useEffect(() => {
    if (!dateOpen) return;
    const onDoc = (e) => {
      if (popRef.current && !popRef.current.contains(e.target)) setDateOpen(false);
    };
    const id = setTimeout(() => document.addEventListener('mousedown', onDoc), 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener('mousedown', onDoc);
    };
  }, [dateOpen]);

  return (
    <div
      className={`task ${task.status === 'done' ? 'done' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', task.id);
        onDragStart(task.id);
      }}
      onDragEnd={onDragEnd}
      style={{ padding: density === 'compact' ? '9px 11px 8px' : undefined }}
    >
      <div className="task-row">
        <div
          className={`checkbox ${task.status === 'done' ? 'checked' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          role="checkbox"
          aria-checked={task.status === 'done'}
        />
        <div className="task-body">
          <div
            ref={titleRef}
            className="task-title"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => {
              const v = e.currentTarget.textContent.trim();
              if (v && v !== task.title) onEdit(v);
              else e.currentTarget.textContent = task.title;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
              if (e.key === 'Escape') { e.currentTarget.textContent = task.title; e.currentTarget.blur(); }
            }}
          >
            {task.title}
          </div>
          <div className="task-meta">
            {due ? (
              <button
                className={`chip svg ${due.tone}`}
                onClick={(e) => { e.stopPropagation(); setDateOpen((v) => !v); }}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2" y="3.5" width="12" height="10" rx="2" />
                  <path d="M2 6.5h12M6 2v3M10 2v3" />
                </svg>
                {due.label}
              </button>
            ) : (
              <button
                className="chip"
                style={{ background: 'transparent', border: '1px dashed var(--line-2)', color: 'var(--ink-3)' }}
                onClick={(e) => { e.stopPropagation(); setDateOpen((v) => !v); }}
              >
                + due
              </button>
            )}
          </div>
        </div>
      </div>
      <button className="task-del" onClick={(e) => { e.stopPropagation(); onDelete(); }} aria-label="Delete task">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
      {dateOpen && (
        <div className="date-popover" ref={popRef} style={{ top: 'calc(100% + 6px)', right: 8 }}>
          <label>Due date</label>
          <div className="row">
            <input type="date" value={dVal} onChange={(e) => setDVal(e.target.value)} />
            <input type="time" value={tVal} onChange={(e) => setTVal(e.target.value)} style={{ maxWidth: 88 }} />
          </div>
          <div className="actions">
            <button className="btn ghost" onClick={() => { onSetDue(null); setDateOpen(false); }}>Clear</button>
            <button
              className="btn primary"
              onClick={() => {
                onSetDue(fromLocalInput(dVal, tVal));
                setDateOpen(false);
              }}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
