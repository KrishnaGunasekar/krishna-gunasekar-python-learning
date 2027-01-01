import type { ChapterData, CheatSheetItem } from '../types/course';
import { CHAPTER_1_CHEATSHEET, CHAPTER_1_LESSONS } from './chapter1';
import { PHASE_1_CHAPTERS } from './chapters/phase1';
import { PHASE_2_CHAPTERS } from './chapters/phase2';
import { PHASE_3_CHAPTERS } from './chapters/phase3';
import { PHASE_4_CHAPTERS } from './chapters/phase4';
import { PHASE_5_CHAPTERS } from './chapters/phase5';

const CHAPTER_1_DATA: ChapterData = {
  number: 1,
  title: 'Python Overview & How It Runs',
  phase: 'Foundations',
  lessons: CHAPTER_1_LESSONS,
  cheatSheet: CHAPTER_1_CHEATSHEET.map((c) => ({ ...c, chapter: 1 })),
};

export const ALL_CHAPTERS: ChapterData[] = [
  CHAPTER_1_DATA,
  ...PHASE_1_CHAPTERS,
  ...PHASE_2_CHAPTERS,
  ...PHASE_3_CHAPTERS,
  ...PHASE_4_CHAPTERS,
  ...PHASE_5_CHAPTERS,
].sort((a, b) => a.number - b.number);

export const ALL_CHEATSHEET_ITEMS: CheatSheetItem[] = ALL_CHAPTERS.flatMap((ch) => ch.cheatSheet);

export function findLessonByRoute(route: string): { chapter: ChapterData; lessonIndex: number } | null {
  const match = route.match(/^\/chapter-(\d+)\/([^/]+)$/);
  if (!match) return null;
  const chNum = Number(match[1]);
  const slug = match[2];
  const chapter = ALL_CHAPTERS.find((c) => c.number === chNum);
  if (!chapter) return null;
  const lessonIndex = chapter.lessons.findIndex((l) => l.slug === slug);
  if (lessonIndex === -1) return null;
  return { chapter, lessonIndex };
}
