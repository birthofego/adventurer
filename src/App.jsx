import { useEffect, useMemo, useState } from 'react';
import { DAYS, dayIndexFromJs } from './data/days.js';
import { seedStore } from './data/seed.js';
import { loadStore, saveStore, loadTweaks, saveTweaks } from './lib/storage.js';
import { uid } from './lib/time.js';
import Motivation from './components/Motivation.jsx';
import Column from './components/Column.jsx';
import TaskCard from './components/TaskCard.jsx';
import DailyPanel from './components/DailyPanel.jsx';
import Tweaks from './components/Tweaks.jsx';

const TWEAK_DEFAULTS = {
  adventurerName: 'Adventurer',
  showMotivation: true,
  boardDensity: 'cozy',
};

const COLUMNS = [
  { key: 'todo',  label: 'Not started' },
  { key: 'doing', label: 'In progress' },
  { key: 'done',  label: 'Completed' },
];

export default function App() {
  const [store, setStore] = useState(() => loadStore() ?? seedStore());
  const [tweaks, setTweaks] = useState(() => loadTweaks(TWEAK_DEFAULTS));
  const [now, setNow] = useState(() => new Date());
  const [tweaksOpen, setTweaksOpen] = useState(false);

  const todayKey = DAYS[dayIndexFromJs(now.getDay())].key;
  const [dayKey, setDayKey] = useState(todayKey);

  useEffect(() => { saveStore(store); }, [store]);
  useEffect(() => { saveTweaks(tweaks); }, [tweaks]);

  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(i);
  }, []);

  const addTask = (status) => {
    const t = { id: uid(), title: 'New quest', status, due: null };
    setStore((s) => ({ ...s, tasks: [...s.tasks, t] }));
  };
  const updateTask = (id, patch) => {
    setStore((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  };
  const deleteTask = (id) => {
    setStore((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) }));
  };
  const toggleTask = (t) => updateTask(t.id, { status: t.status === 'done' ? 'todo' : 'done' });
  const moveTask = (id, status) => updateTask(id, { status });

  const tasksByStatus = useMemo(
    () => ({
      todo:  store.tasks.filter((t) => t.status === 'todo'),
      doing: store.tasks.filter((t) => t.status === 'doing'),
      done:  store.tasks.filter((t) => t.status === 'done'),
    }),
    [store.tasks],
  );

  const dailyItems = store.daily[dayKey] || [];
  const addDaily = (text) =>
    setStore((s) => ({
      ...s,
      daily: { ...s.daily, [dayKey]: [...(s.daily[dayKey] || []), { id: uid(), text, done: false }] },
    }));
  const toggleDaily = (id) =>
    setStore((s) => ({
      ...s,
      daily: { ...s.daily, [dayKey]: s.daily[dayKey].map((i) => (i.id === id ? { ...i, done: !i.done } : i)) },
    }));
  const editDaily = (id, text) =>
    setStore((s) => ({
      ...s,
      daily: { ...s.daily, [dayKey]: s.daily[dayKey].map((i) => (i.id === id ? { ...i, text } : i)) },
    }));
  const deleteDaily = (id) =>
    setStore((s) => ({
      ...s,
      daily: { ...s.daily, [dayKey]: s.daily[dayKey].filter((i) => i.id !== id) },
    }));

  const hour = now.getHours();
  const greet =
    hour < 5  ? 'Up late' :
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
    hour < 21 ? 'Good evening' :
                'Late night';
  const dateLabel = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const timeLabel = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();

  const setTweak = (patch) => setTweaks((t) => ({ ...t, ...patch }));
  const name = tweaks.adventurerName || 'Adventurer';

  return (
    <div className="app">
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          Adventurer
        </div>
        <div className="topbar-right">
          <div className="date-pill">
            <span>{dateLabel}</span>
            <span style={{ color: 'var(--ink-3)' }}>·</span>
            <span className="clock">{timeLabel}</span>
          </div>
          <button
            className="gear-btn"
            onClick={() => setTweaksOpen((v) => !v)}
            aria-label="Settings"
            title="Tweaks"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </div>
      </div>

      <Motivation show={tweaks.showMotivation} name={name} />

      <div className="greeting">
        <h1>
          {greet}, <span className="soft">{name}.</span>
        </h1>
        <div className="greeting-meta">
          <span>{tasksByStatus.todo.length} to start</span>
          <span className="dot" />
          <span>{tasksByStatus.doing.length} in progress</span>
          <span className="dot" />
          <span>{tasksByStatus.done.length} completed</span>
        </div>
      </div>

      <div className="layout">
        <div>
          <div className="board-header">
            <div className="board-title">Quest Board</div>
            <button className="board-add" onClick={() => addTask('todo')}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
              New quest
            </button>
          </div>
          <div className="columns">
            {COLUMNS.map((col) => (
              <Column
                key={col.key}
                status={col.key}
                label={col.label}
                tasks={tasksByStatus[col.key]}
                onDrop={moveTask}
                onAdd={() => addTask(col.key)}
              >
                {tasksByStatus[col.key].map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    onToggle={() => toggleTask(t)}
                    onEdit={(v) => updateTask(t.id, { title: v })}
                    onDelete={() => deleteTask(t.id)}
                    onSetDue={(iso) => updateTask(t.id, { due: iso })}
                    onDragStart={() => {}}
                    onDragEnd={() => {}}
                    density={tweaks.boardDensity}
                  />
                ))}
              </Column>
            ))}
          </div>
        </div>

        <DailyPanel
          dayKey={dayKey}
          setDayKey={setDayKey}
          todayKey={todayKey}
          items={dailyItems}
          onAdd={addDaily}
          onToggle={toggleDaily}
          onEdit={editDaily}
          onDelete={deleteDaily}
        />
      </div>

      <Tweaks
        open={tweaksOpen}
        onClose={() => setTweaksOpen(false)}
        tweaks={tweaks}
        setTweak={setTweak}
      />
    </div>
  );
}
