import assert from 'node:assert/strict';
import { PROFESSIONS } from '../src/trainer/data.js';
import { colorFor, craftResult, gradeTest, isLocked, trainedRankForSkill } from '../src/trainer/skill.js';
import { TESTS } from '../src/trainer/tests.js';

const byId = Object.fromEntries(PROFESSIONS.map((profession) => [profession.id, profession]));
const quest = (professionId, questId) => byId[professionId].quests.find((item) => item.id === questId);

for (const profession of PROFESSIONS) {
  assert.equal(profession.start, 0, profession.id);
  for (const item of profession.quests) {
    const questions = TESTS[item.id];
    assert.ok(questions && questions.length >= 3, item.id);
    for (const question of questions) {
      assert.ok(question.answer >= 0 && question.answer < question.choices.length, item.id);
    }
  }
}

const sample = TESTS['react-keys'];
assert.equal(gradeTest(sample, [1, 1, 1]).passed, true);
assert.equal(gradeTest(sample, [0, 1, 1]).passed, false);

assert.equal(trainedRankForSkill(0), 0);
assert.equal(trainedRankForSkill(35), 0);
assert.equal(trainedRankForSkill(75), 0);
assert.equal(trainedRankForSkill(76), 1);
assert.equal(trainedRankForSkill(145), 1);
assert.equal(trainedRankForSkill(186), 2);

assert.equal(colorFor(186, quest('react', 'react-keys')), 'grey');
assert.equal(colorFor(186, quest('react', 'react-effects')), 'yellow');
assert.equal(colorFor(186, quest('react', 'react-reconcile')), 'orange');
assert.equal(colorFor(168, quest('typescript', 'ts-props')), 'grey');
assert.equal(colorFor(168, quest('typescript', 'ts-unions')), 'orange');
assert.equal(colorFor(35, quest('algo', 'algo-sum')), 'orange');
assert.equal(colorFor(15, quest('node', 'node-health')), 'orange');

const english = craftResult({
  skill: 145,
  trainedRank: 1,
  quest: quest('english', 'en-pitch'),
});
assert.equal(english.skill, 150);
assert.equal(english.gain, 5);
assert.equal(english.reason, 'capped');

const blocked = craftResult({
  skill: 150,
  trainedRank: 1,
  quest: quest('english', 'en-finpay'),
});
assert.equal(blocked.reason, 'cap');
assert.equal(blocked.gain, 0);

const grey = craftResult({
  skill: 186,
  trainedRank: 2,
  quest: quest('react', 'react-keys'),
});
assert.equal(grey.reason, 'grey');
assert.equal(grey.gain, 0);

const htmlMiddle = quest('markup', 'bank-html-middle');
assert.equal(isLocked(0, htmlMiddle), true);
assert.equal(isLocked(8, htmlMiddle), false);
assert.equal(craftResult({ skill: 0, trainedRank: 0, quest: htmlMiddle }).reason, 'locked');

for (const profession of PROFESSIONS) {
  for (const item of profession.quests) {
    if (!item.source) continue;
    assert.ok(item.source.includes('YauhenKavalchuk/interview-questions'), item.id);
    assert.ok(item.topics.length >= 3, item.id);
    const questions = TESTS[item.id];
    assert.equal(gradeTest(questions, questions.map((question) => question.answer)).passed, true, item.id);
  }
}

console.log('trainer skill checks passed');
