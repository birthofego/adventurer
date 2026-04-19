import { useState } from 'react';

export default function Column({ status, label, tasks, onDrop, onAdd, children }) {
  const [over, setOver] = useState(false);
  return (
    <div
      className={`col ${over ? 'drag-over' : ''}`}
      data-status={status}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const id = e.dataTransfer.getData('text/plain');
        if (id) onDrop(id, status);
      }}
    >
      <div className="col-head">
        <div className="col-head-left">
          <span className="col-dot" />
          <span>{label}</span>
        </div>
        <span className="col-count">{tasks.length}</span>
      </div>
      <div className="card-list">{children}</div>
      <button className="col-add" onClick={onAdd}>+ Add task</button>
    </div>
  );
}
