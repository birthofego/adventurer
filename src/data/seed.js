import { uid } from '../lib/time.js';

export function seedStore() {
  const now = new Date();
  const plusH = (h) => new Date(now.getTime() + h * 3600 * 1000).toISOString();
  const minusH = (h) => new Date(now.getTime() - h * 3600 * 1000).toISOString();
  return {
    tasks: [
      { id: uid(), title: 'Design the onboarding flow',    status: 'todo',  due: plusH(26) },
      { id: uid(), title: 'Review PR from Naomi',          status: 'todo',  due: plusH(3) },
      { id: uid(), title: 'Draft Q2 roadmap',              status: 'todo',  due: null },
      { id: uid(), title: 'Interview prep — senior role',  status: 'doing', due: plusH(6) },
      { id: uid(), title: 'Rework settings empty state',   status: 'doing', due: null },
      { id: uid(), title: 'Ship dark mode toggle',         status: 'done',  due: minusH(2) },
      { id: uid(), title: 'Write changelog for 1.4',       status: 'done',  due: minusH(20) },
    ],
    daily: {
      mon: [
        { id: uid(), text: 'Morning stretch', done: false },
        { id: uid(), text: 'Inbox zero', done: false },
        { id: uid(), text: '20 min reading', done: false },
      ],
      tue: [
        { id: uid(), text: 'Gym — legs day', done: false },
        { id: uid(), text: 'Sketch icon set', done: false },
      ],
      wed: [
        { id: uid(), text: 'Team standup', done: false },
        { id: uid(), text: 'Dentist @ 3pm', done: false },
        { id: uid(), text: 'Pay electric bill', done: false },
        { id: uid(), text: 'Call mom', done: false },
      ],
      thu: [
        { id: uid(), text: 'Deep work block', done: false },
        { id: uid(), text: 'Prep weekly demo', done: false },
      ],
      fri: [
        { id: uid(), text: 'Retrospective notes', done: false },
        { id: uid(), text: 'Groceries run', done: false },
        { id: uid(), text: 'Pick up laundry', done: false },
      ],
      sat: [
        { id: uid(), text: 'Long walk', done: false },
        { id: uid(), text: 'Cook something new', done: false },
      ],
      sun: [
        { id: uid(), text: 'Meal prep', done: false },
        { id: uid(), text: 'Plan the week', done: false },
        { id: uid(), text: 'Tidy desk', done: false },
      ],
    },
  };
}
