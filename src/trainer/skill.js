export const RANKS = [
  { id: 'apprentice', name: 'Ученик', min: 0, max: 75 },
  { id: 'journeyman', name: 'Подмастерье', min: 76, max: 150 },
  { id: 'expert', name: 'Умелец', min: 151, max: 225 },
  { id: 'artisan', name: 'Искусник', min: 226, max: 300 },
];

export const COLOR_LABEL = {
  orange: 'Оранжевый',
  yellow: 'Жёлтый',
  green: 'Зелёный',
  grey: 'Серый',
};

export const GAIN = {
  orange: 8,
  yellow: 5,
  green: 2,
  grey: 0,
};

export function trainedRankForSkill(skill) {
  let index = 0;
  RANKS.forEach((rank, i) => {
    if (skill >= rank.min) index = i;
  });
  return index;
}

export function rankByIndex(index) {
  return RANKS[Math.min(Math.max(index, 0), RANKS.length - 1)];
}

export function gradeTest(questions, picks) {
  const wrong = questions.map((question, index) => picks[index] !== question.answer);
  const correctCount = wrong.filter((isWrong) => !isWrong).length;
  return {
    passed: questions.length > 0 && correctCount === questions.length,
    correctCount,
    total: questions.length,
    wrong,
  };
}

export function isLocked(skill, quest) {
  return skill < (quest.learnAt || 0);
}

export function colorFor(skill, quest) {
  if (skill < quest.orange) return 'orange';
  if (skill < quest.yellow) return 'yellow';
  if (skill < quest.green) return 'green';
  return 'grey';
}

export function craftResult({ skill, trainedRank, quest }) {
  if (isLocked(skill, quest)) {
    return { color: 'grey', gain: 0, skill, reason: 'locked', learnAt: quest.learnAt };
  }
  const color = colorFor(skill, quest);
  const raw = GAIN[color];
  const rank = rankByIndex(trainedRank);
  const atCap = skill >= rank.max && trainedRank < RANKS.length - 1;

  if (raw === 0) {
    return { color, gain: 0, skill, reason: 'grey' };
  }
  if (atCap) {
    return { color, gain: 0, skill, reason: 'cap', capName: rank.name };
  }
  const next = Math.min(skill + raw, rank.max, 300);
  const gain = next - skill;
  const hitCap = next >= rank.max && trainedRank < RANKS.length - 1;
  return {
    color,
    gain,
    skill: next,
    reason: hitCap && gain < raw ? 'capped' : 'up',
    capName: rank.name,
  };
}
