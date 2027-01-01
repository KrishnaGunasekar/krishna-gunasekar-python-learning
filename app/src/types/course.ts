export interface WhatChangedItem {
  type: 'add' | 'update' | 'highlight';
  label: string;
}

export interface PredictQuiz {
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VisualBox {
  label: string;
  value?: string;
  sub?: string;
  tone?: 'default' | 'blue' | 'amber' | 'green' | 'red' | 'purple';
  active?: boolean;
}

export interface StepVisual {
  mode: 'pipeline' | 'memory' | 'comparison' | 'sequence' | 'scopes';
  metrics?: Array<{ label: string; value: string; active?: boolean }>;
  caption?: string;
  items?: VisualBox[];
  leftTitle?: string;
  leftCode?: string;
  leftNote?: string;
  rightTitle?: string;
  rightCode?: string;
  rightNote?: string;
}

export interface LessonStep {
  id: number;
  shortTitle: string;
  tag: string;
  title: string;
  body: string[];
  analogy?: string;
  keyPoints?: string[];
  commonMistake?: string;
  codeSnippet?: string;
  predictQuiz?: PredictQuiz;
  visual?: StepVisual;
  goodToKnow: string;
  whatChanged: WhatChangedItem[];
}

export interface LabPreset {
  id: string;
  label: string;
  code: string;
  note: string;
}

export interface LabChallenge {
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  testCode: string;
  hint: string;
}

export interface Lesson {
  id: string;
  slug: string;
  lessonNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  youWillLearn: string[];
  steps: LessonStep[];
  presets: LabPreset[];
  challenge: LabChallenge;
}

export interface ParsonsPuzzleData {
  id: string;
  title: string;
  prompt: string;
  correctLines: string[];
  hint: string;
}

export interface CheatSheetItem {
  id: string;
  chapter?: number;
  category: string;
  title: string;
  snippet: string;
  note: string;
}

export interface ChapterData {
  number: number;
  title: string;
  phase: RoadmapChapter['phase'];
  lessons: Lesson[];
  cheatSheet: CheatSheetItem[];
}

export interface FinalAssessmentProblem {
  id: string;
  number: number;
  chapter: number;
  title: string;
  topics: string[];
  difficulty: 'Hard' | 'Expert';
  prompt: string;
  constraints: string[];
  starterCode: string;
  solutionCode: string;
  testCases: Array<{ name: string; testCode: string }>;
  hint: string;
}

export interface RoadmapChapter {
  number: number;
  title: string;
  phase: 'Foundations' | 'Data & Flow' | 'Functions & Architecture' | 'Object-Oriented Python' | 'Production & Concurrency';
  summary: string;
  pdf1Topics: string;
  pdf2Programs: string;
  interactiveVisualizers: string[];
  status: 'live' | 'planned';
  lessonsCount: number;
}
