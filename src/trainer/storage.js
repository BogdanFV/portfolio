import { PROFESSIONS } from './data';
import { trainedRankForSkill } from './skill';

const KEY = 'frontend-trainer-v2';

function blank() {
  const professions = {};
  for (const profession of PROFESSIONS) {
    professions[profession.id] = {
      skill: profession.start,
      trainedRank: trainedRankForSkill(profession.start),
    };
  }
  return { version: 2, professions, done: {}, log: [] };
}

export function loadProgress() {
  const fresh = blank();
  try {
    localStorage.removeItem('frontend-trainer-v1');
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 2) return fresh;
    for (const profession of PROFESSIONS) {
      const current = saved.professions?.[profession.id];
      if (!current || typeof current.skill !== 'number') {
        saved.professions[profession.id] = fresh.professions[profession.id];
      }
    }
    saved.done = saved.done || {};
    saved.log = Array.isArray(saved.log) ? saved.log : [];
    return saved;
  } catch {
    return fresh;
  }
}

export function saveProgress(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearProgress() {
  localStorage.removeItem(KEY);
}
