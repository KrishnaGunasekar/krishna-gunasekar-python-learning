import confetti from 'canvas-confetti';

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string;
  completedSteps: string[]; // e.g. "ch1-l1:1"
  solvedQuizzes: string[];  // e.g. "ch1-l1:2"
  solvedChallenges: string[]; // e.g. "ch1-l1"
  peekedSolutions: string[];
  solvedParsons: string[];
  solvedBosses: string[];
  badges: string[];
  learnerName: string;
  soundEnabled: boolean;
}

const STORAGE_KEY = 'pym:progress:v1';

export const RANKS = [
  { minXp: 0, title: 'Explorer', color: '#64748b' },
  { minXp: 100, title: 'Script Writer', color: '#2563eb' },
  { minXp: 250, title: 'Data Wrangler', color: '#059669' },
  { minXp: 500, title: 'Pythonic Builder', color: '#d97706' },
  { minXp: 1000, title: 'Python Expert', color: '#7c3aed' },
];

export function getRank(xp: number) {
  let current = RANKS[0];
  let next: (typeof RANKS)[number] | null = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] ?? null;
    }
  }
  return { current, next };
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function loadProgress(): UserProgress {
  const today = todayIso();
  const defaults: UserProgress = {
    xp: 0,
    streak: 1,
    lastActiveDate: today,
    completedSteps: [],
    solvedQuizzes: [],
    solvedChallenges: [],
    peekedSolutions: [],
    solvedParsons: [],
    solvedBosses: [],
    badges: [],
    learnerName: '',
    soundEnabled: true,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = { ...defaults, ...JSON.parse(raw) } as UserProgress;
    if (parsed.lastActiveDate !== today) {
      if (parsed.lastActiveDate === yesterdayIso()) {
        parsed.streak = (parsed.streak || 0) + 1;
      } else {
        parsed.streak = 1;
      }
      parsed.lastActiveDate = today;
      saveProgress(parsed);
    }
    return parsed;
  } catch {
    return defaults;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function playChime(type: 'success' | 'step' | 'error', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, startOffset: number, duration: number, vol = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'error' ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(vol, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    };

    if (type === 'success') {
      playTone(523.25, 0, 0.14);
      playTone(659.25, 0.09, 0.14);
      playTone(783.99, 0.18, 0.24);
    } else if (type === 'step') {
      playTone(440, 0, 0.08, 0.04);
    } else {
      playTone(220, 0, 0.16, 0.05);
    }
  } catch {
    // ignore audio restrictions
  }
}

export function fireCelebration(intensity: 'small' | 'big' = 'small'): void {
  try {
    confetti({
      particleCount: intensity === 'big' ? 95 : 42,
      spread: intensity === 'big' ? 80 : 55,
      origin: { y: 0.65 },
    });
  } catch {
    // ignore
  }
}
