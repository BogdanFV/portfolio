import { useEffect, useMemo, useState } from 'react';
import { PROFESSIONS } from './data';
import { INTERVIEW_SECTIONS, INTERVIEW_SOURCE } from './interviewTrack';
import { COLOR_LABEL, GAIN, RANKS, colorFor, craftResult, gradeTest, isLocked, rankByIndex } from './skill';
import { isMuted, playCue, setMuted } from './sound';
import { clearProgress, loadProgress, saveProgress } from './storage';
import { TESTS } from './tests';
import './trainer.css';

function questById(id) {
  for (const profession of PROFESSIONS) {
    const quest = profession.quests.find((item) => item.id === id);
    if (quest) return { profession, quest };
  }
  return null;
}

function professionName(id) {
  return PROFESSIONS.find((item) => item.id === id)?.name || 'навык';
}

function bestOpenColor(profession, progress, done) {
  const colors = profession.quests
    .filter((quest) => !done[quest.id] && !isLocked(progress.skill, quest))
    .map((quest) => colorFor(progress.skill, quest));
  return ['orange', 'yellow', 'green'].find((color) => colors.includes(color)) || 'grey';
}

function suggestions(state) {
  const found = [];
  for (const profession of PROFESSIONS) {
    const progress = state.professions[profession.id];
    for (const quest of profession.quests) {
      if (state.done[quest.id] || isLocked(progress.skill, quest)) continue;
      const color = colorFor(progress.skill, quest);
      if (color === 'grey') continue;
      found.push({ profession, quest, color, weight: { orange: 3, yellow: 2, green: 1 }[color] });
    }
  }
  found.sort((a, b) => b.weight - a.weight || a.quest.orange - b.quest.orange);
  return found.slice(0, 3);
}

function formatWhen(stamp) {
  return new Intl.DateTimeFormat('ru', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }).format(stamp);
}

export default function TrainerApp() {
  const [state, setState] = useState(loadProgress);
  const [professionId, setProfessionId] = useState(PROFESSIONS[0].id);
  const [questId, setQuestId] = useState(PROFESSIONS[0].quests[0].id);
  const [installEvent, setInstallEvent] = useState(null);
  const [flash, setFlash] = useState(null);
  const [picks, setPicks] = useState({});
  const [misses, setMisses] = useState([]);
  const [muted, setMutedState] = useState(isMuted);

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  useEffect(() => {
    setPicks({});
    setMisses([]);
  }, [questId]);

  useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setInstallEvent(event);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const profession = PROFESSIONS.find((item) => item.id === professionId) || PROFESSIONS[0];
  const progress = state.professions[profession.id];
  const rank = rankByIndex(progress.trainedRank);
  const nextRank = RANKS[progress.trainedRank + 1];
  const atCap = progress.skill >= rank.max && Boolean(nextRank);
  const selected = questById(questId);
  const board = useMemo(() => suggestions(state), [state]);
  const total = PROFESSIONS.reduce((sum, item) => sum + state.professions[item.id].skill, 0);

  function openQuest(nextProfessionId, nextQuestId) {
    setProfessionId(nextProfessionId);
    setQuestId(nextQuestId);
  }

  function turnIn(quest, current) {
    const currentProgress = state.professions[current.id];
    if (state.done[quest.id]) {
      playCue('deny');
      setFlash({ tone: 'done', text: 'Этот рецепт уже сдан.' });
      return;
    }
    const result = craftResult({
      skill: currentProgress.skill,
      trainedRank: currentProgress.trainedRank,
      quest,
    });
    if (result.reason === 'cap') {
      playCue('deny');
      setFlash({
        tone: 'cap',
        text: `${current.name} упёрся в ранг «${result.capName}». Сначала открой следующий ранг у тренера.`,
      });
      return;
    }
    const entry = {
      type: 'craft',
      professionId: current.id,
      questId: quest.id,
      questName: quest.name,
      color: result.color,
      gain: result.gain,
      fromSkill: currentProgress.skill,
      toSkill: result.skill,
      reason: result.reason,
      t: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      professions: {
        ...prev.professions,
        [current.id]: { ...prev.professions[current.id], skill: result.skill },
      },
      done: { ...prev.done, [quest.id]: { gain: result.gain } },
      log: [entry, ...prev.log].slice(0, 30),
    }));
    playCue(result.gain > 0 ? 'pass' : 'grey');
    if (result.gain > 0) {
      setFlash({
        tone: 'up',
        text: result.reason === 'capped'
          ? `${quest.name}: +${result.gain}. Дальше только через тренера, ранг «${result.capName}» заполнен.`
          : `${quest.name}: +${result.gain}. Навык ${result.skill}.`,
      });
    } else {
      setFlash({ tone: 'grey', text: `${quest.name} уже серый. Навык не вырос, рецепт отмечен сданным.` });
    }
  }

  function train() {
    if (!nextRank || progress.skill < rank.max) return;
    const fromRank = progress.trainedRank;
    setState((prev) => ({
      ...prev,
      professions: {
        ...prev.professions,
        [profession.id]: { ...prev.professions[profession.id], trainedRank: fromRank + 1 },
      },
      log: [{
        type: 'train',
        professionId: profession.id,
        fromRank,
        toRank: fromRank + 1,
        t: Date.now(),
      }, ...prev.log].slice(0, 30),
    }));
    playCue('rank');
    setFlash({ tone: 'up', text: `Тренер открыл ранг «${nextRank.name}». Потолок теперь ${nextRank.max}.` });
  }

  function undo() {
    const last = state.log[0];
    if (!last) return;
    setState((prev) => {
      if (last.type === 'train') {
        return {
          ...prev,
          professions: {
            ...prev.professions,
            [last.professionId]: { ...prev.professions[last.professionId], trainedRank: last.fromRank },
          },
          log: prev.log.slice(1),
        };
      }
      const done = { ...prev.done };
      delete done[last.questId];
      return {
        ...prev,
        professions: {
          ...prev.professions,
          [last.professionId]: { ...prev.professions[last.professionId], skill: last.fromSkill },
        },
        done,
        log: prev.log.slice(1),
      };
    });
    setFlash({ tone: 'grey', text: 'Последняя сдача отменена.' });
  }

  function submitTest() {
    if (!selected) return;
    const { profession: current, quest } = selected;
    if (isLocked(progress.skill, quest)) {
      playCue('deny');
      setFlash({ tone: 'cap', text: `${quest.name} откроется с навыка ${quest.learnAt}.` });
      return;
    }
    const questions = TESTS[quest.id] || [];
    if (questions.some((_, index) => picks[index] === undefined)) {
      playCue('deny');
      setFlash({ tone: 'cap', text: 'Ответь на все вопросы.' });
      return;
    }
    const graded = gradeTest(questions, picks);
    if (!graded.passed) {
      playCue('fail');
      setMisses(graded.wrong);
      setFlash({
        tone: 'grey',
        text: `${graded.correctCount} из ${graded.total}. Неверные отмечены, правильный ответ не показываю.`,
      });
      return;
    }
    setMisses([]);
    turnIn(quest, current);
  }

  function reset() {
    clearProgress();
    const fresh = loadProgress();
    setState(fresh);
    setFlash({ tone: 'grey', text: 'Прогресс сброшен к стартовым навыкам.' });
  }

  async function install() {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  }

  const fill = Math.min(100, Math.max(0, ((progress.skill - rank.min) / (rank.max - rank.min)) * 100));
  const activeQuest = selected?.quest;
  const activeLocked = activeQuest ? isLocked(progress.skill, activeQuest) : false;
  const activeColor = activeQuest ? colorFor(progress.skill, activeQuest) : 'grey';
  const activeDone = activeQuest ? state.done[activeQuest.id] : null;
  const preview = activeQuest && !activeDone
    ? craftResult({ skill: progress.skill, trainedRank: progress.trainedRank, quest: activeQuest })
    : null;

  return (
    <main className="app">
      <header className="top">
        <div>
          <p className="eyebrow">Профессии фронтенда</p>
          <h1>Прокачка</h1>
          <p className="who">Богдан · Тбилиси · сумма навыков {total}</p>
        </div>
        <div className="top-actions">
          {installEvent && <button className="gold" onClick={install}>Поставить на экран</button>}
          <button
            className="ghost"
            onClick={() => {
              const next = !muted;
              setMuted(next);
              setMutedState(next);
              if (!next) playCue('pass');
            }}
          >
            {muted ? 'Звук выкл' : 'Звук вкл'}
          </button>
          <button className="ghost" onClick={undo} disabled={!state.log.length}>Отменить последнюю</button>
        </div>
      </header>

      <p className="legend">
        <span><i className="pip orange" /> Оранжевый +{GAIN.orange}</span>
        <span><i className="pip yellow" /> Жёлтый +{GAIN.yellow}</span>
        <span><i className="pip green" /> Зелёный +{GAIN.green}</span>
        <span><i className="pip grey" /> Серый +0</span>
      </p>

      <section className="today">
        <h2>Сегодня в станке</h2>
        {board.length === 0 ? (
          <p className="who">Открытых цветных рецептов нет. Либо всё сдано, либо остатки серые.</p>
        ) : (
          <div className="today-list">
            {board.map((item) => (
              <button
                key={item.quest.id}
                className={item.quest.id === questId ? 'today-card active' : 'today-card'}
                onClick={() => openQuest(item.profession.id, item.quest.id)}
              >
                <small>{item.profession.name} · {COLOR_LABEL[item.color]}</small>
                <strong>{item.quest.name}</strong>
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="layout">
        <nav className="prof-list" aria-label="Профессии">
          {PROFESSIONS.map((item) => {
            const itemProgress = state.professions[item.id];
            const itemRank = rankByIndex(itemProgress.trainedRank);
            const best = bestOpenColor(item, itemProgress, state.done);
            return (
              <button
                key={item.id}
                className={item.id === profession.id ? 'prof active' : 'prof'}
                onClick={() => {
                  setProfessionId(item.id);
                  const open = item.quests.find((quest) => !state.done[quest.id] && !isLocked(itemProgress.skill, quest) && colorFor(itemProgress.skill, quest) !== 'grey')
                    || item.quests.find((quest) => !state.done[quest.id] && !isLocked(itemProgress.skill, quest))
                    || item.quests[0];
                  setQuestId(open.id);
                }}
              >
                <small><i className={`pip ${best}`} /> {itemRank.name}</small>
                <strong>{item.name}</strong>
                <span className="meter" aria-hidden="true"><span style={{ width: `${Math.min(100, ((itemProgress.skill - itemRank.min) / (itemRank.max - itemRank.min)) * 100)}%` }} /></span>
                <small>{itemProgress.skill} / {itemRank.max}</small>
              </button>
            );
          })}
        </nav>

        <section className="panel" style={{ padding: 12 }}>
          <h2>{profession.name}</h2>
          <p className="who" style={{ marginTop: 0 }}>{profession.summary}</p>
          <p className="who">{rank.name} · {progress.skill} / {rank.max}</p>
          <div className="meter" style={{ margin: '8px 0 12px' }}><span style={{ width: `${fill}%` }} /></div>
          {atCap && (
            <div className="trainer-call">
              <strong>Тренер</strong>
              <p className="who">Ранг «{rank.name}» заполнен. Следующий — «{nextRank.name}», потолок {nextRank.max}.</p>
              <button className="gold" onClick={train}>Открыть ранг</button>
            </div>
          )}
          <div className="quest-list">
            {profession.quests.map((quest) => {
              const locked = isLocked(progress.skill, quest);
              const color = colorFor(progress.skill, quest);
              const done = state.done[quest.id];
              const projected = craftResult({
                skill: progress.skill,
                trainedRank: progress.trainedRank,
                quest,
              });
              return (
                <button
                  key={quest.id}
                  className={`quest ${locked ? 'locked' : color} ${quest.id === questId ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => setQuestId(quest.id)}
                >
                  <i className={`pip ${done || locked ? 'grey' : color}`} />
                  <span>
                    <strong>{quest.name}</strong>
                    <small style={{ display: 'block' }}>
                      {done ? 'Сдано' : locked ? `Рано · с навыка ${quest.learnAt}` : projected.reason === 'cap' ? 'Ждёт тренера' : COLOR_LABEL[color]} · {quest.minutes} мин
                    </small>
                    {quest.gate === 'resume' && <span className="gate">После этого Node можно писать в резюме</span>}
                  </span>
                  <span className="gain">{done ? `+${done.gain}` : locked || projected.reason === 'cap' ? 'стоп' : `+${projected.gain}`}</span>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="detail panel">
          {activeQuest ? (
            <>
              <h2>{activeQuest.name}</h2>
              <p className="lead">{activeQuest.lead}</p>
              <p className="who">
                {activeDone
                  ? `Сдано · +${activeDone.gain}`
                  : activeLocked
                    ? `Откроется с навыка ${activeQuest.learnAt}`
                    : preview?.reason === 'cap'
                      ? 'Ранг заполнен, очки не придут'
                      : `${COLOR_LABEL[activeColor]} · сдача даст +${preview?.gain ?? 0}`}
                {' '}· {activeQuest.minutes} мин
              </p>
              {activeQuest.topics?.length > 0 && (
                <ul className="steps">
                  {activeQuest.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              )}
              {activeQuest.source && (
                <p className="proof">
                  Список вопросов и видео:{' '}
                  <a href={activeQuest.source} target="_blank" rel="noreferrer">interview-questions</a>
                  {' '}· Yauhen Kavalchuk
                </p>
              )}
              {activeLocked ? (
                <p className="who">Тест появится, когда навык этой профессии дойдёт до порога. Темы и видео можно смотреть уже сейчас.</p>
              ) : (
              <form
                className="quiz"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (preview?.reason === 'cap') train();
                  else submitTest();
                }}
              >
                {(TESTS[activeQuest.id] || []).map((question, index) => (
                  <fieldset key={question.prompt} className={misses[index] ? 'q miss' : 'q'}>
                    <p>{index + 1}. {question.prompt}</p>
                    {question.choices.map((choice, choiceIndex) => (
                      <label key={choice}>
                        <input
                          type="radio"
                          name={`${activeQuest.id}-${index}`}
                          checked={picks[index] === choiceIndex}
                          disabled={Boolean(activeDone)}
                          onChange={() => {
                            setPicks((current) => ({ ...current, [index]: choiceIndex }));
                            setMisses([]);
                          }}
                        />
                        <span>{choice}</span>
                      </label>
                    ))}
                  </fieldset>
                ))}
                <div className="actions">
                  <button className="gold" type="submit" disabled={Boolean(activeDone)}>
                    {activeDone ? 'Уже сдано' : preview?.reason === 'cap' ? 'Открыть ранг' : 'Проверить тест'}
                  </button>
                </div>
              </form>
              )}
            </>
          ) : (
            <p>Выбери рецепт.</p>
          )}
          {flash && <p className={`flash ${flash.tone}`} role="status">{flash.text}</p>}
          <div className="log">
            {state.log.slice(0, 6).map((entry) => (
              <p key={entry.t}>
                {formatWhen(entry.t)} · {entry.type === 'train'
                  ? `Тренер: ${professionName(entry.professionId)} → ${RANKS[entry.toRank].name}`
                  : `${entry.questName}: ${entry.gain > 0 ? `+${entry.gain}` : 'без очков'}`}
              </p>
            ))}
          </div>
        </aside>
      </div>

      <section className="catalog panel">
        <h2>Банк вопросов</h2>
        <p className="who">
          Темы и проверки написаны для этого тренажёра. Полные формулировки и видеоразборы:{' '}
          <a href={INTERVIEW_SOURCE} target="_blank" rel="noreferrer">Yauhen Kavalchuk, interview-questions</a>.
        </p>
        <ul className="section-list">
          {INTERVIEW_SECTIONS.map((section) => (
            <li key={section.file}>
              <a href={`${INTERVIEW_SOURCE}/blob/main/questions/${section.file}.md`} target="_blank" rel="noreferrer">
                <strong>{section.name}</strong>
                <small>{section.bands}</small>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <details className="reset">
        <summary>Сбросить прогресс</summary>
        <p>Вернёт стартовые навыки. Сданные рецепты пропадут из этого браузера.</p>
        <button className="quiet" onClick={reset}>Сбросить</button>
      </details>
    </main>
  );
}
