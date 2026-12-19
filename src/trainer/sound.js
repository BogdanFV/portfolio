const MUTE_KEY = 'frontend-trainer-mute';

let context;

export function isMuted() {
  return localStorage.getItem(MUTE_KEY) === '1';
}

export function setMuted(muted) {
  localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
}

function audio() {
  if (!context) context = new AudioContext();
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, start, duration, type, gain) {
  const ac = audio();
  const oscillator = ac.createOscillator();
  const amp = ac.createGain();
  const at = ac.currentTime + start;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, at);
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  oscillator.connect(amp);
  amp.connect(ac.destination);
  oscillator.start(at);
  oscillator.stop(at + duration + 0.02);
}

export function playCue(kind) {
  if (isMuted()) return;
  try {
    if (kind === 'pass') {
      tone(494, 0, 0.11, 'triangle', 0.07);
      tone(740, 0.09, 0.16, 'triangle', 0.06);
    } else if (kind === 'fail') {
      tone(185, 0, 0.16, 'square', 0.035);
    } else if (kind === 'rank') {
      tone(370, 0, 0.09, 'sine', 0.06);
      tone(494, 0.08, 0.09, 'sine', 0.06);
      tone(622, 0.16, 0.18, 'sine', 0.07);
    } else if (kind === 'grey') {
      tone(311, 0, 0.14, 'sine', 0.045);
    } else if (kind === 'deny') {
      tone(208, 0, 0.07, 'triangle', 0.04);
    }
  } catch {
    // Autoplay can stay blocked until the next click.
  }
}
