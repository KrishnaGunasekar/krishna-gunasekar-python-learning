import type { FinalAssessmentProblem } from '../types/course';
import { CH1_6_PROBLEMS } from './assessment/ch1_6';
import { CH7_12_PROBLEMS } from './assessment/ch7_12';
import { CH13_18_PROBLEMS } from './assessment/ch13_18';

export const FINAL_ASSESSMENT_PROBLEMS: FinalAssessmentProblem[] = [
  ...CH1_6_PROBLEMS,
  ...CH7_12_PROBLEMS,
  ...CH13_18_PROBLEMS,
];
