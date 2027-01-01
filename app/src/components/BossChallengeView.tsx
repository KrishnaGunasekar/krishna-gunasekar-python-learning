import React from 'react';
import { Award, CheckCircle2, Trophy } from 'lucide-react';
import { CHAPTER_1_BOSS, CHAPTER_1_PARSONS } from '../data/chapter1';
import { ParsonsPuzzle } from './ParsonsPuzzle';
import { PythonLab } from './PythonLab';

interface Props {
  solvedParsons: boolean;
  solvedBoss: boolean;
  theme: 'light' | 'dark';
  onParsonsSolved: (id: string) => void;
  onBossSolved: (id: string) => void;
  onSolutionPeeked: (id: string) => void;
}

export const BossChallengeView: React.FC<Props> = ({
  solvedParsons,
  solvedBoss,
  theme,
  onParsonsSolved,
  onBossSolved,
  onSolutionPeeked,
}) => {
  return (
    <div className="boss-page">
      <div className="boss-hero">
        <div className="boss-eyebrow">
          <Trophy size={15} /> Chapter 1 Mastery Gate
        </div>
        <h1>Chapter 1 Boss Challenge</h1>
        <p>
          Prove your Chapter 1 skills in two steps: first assemble a clean top-to-bottom Python script,
          then build and verify the Invoice &amp; Split Calculator using real Python 3.
        </p>
        {solvedBoss && (
          <div className="boss-unlocked-banner">
            <Award size={18} />
            <span>
              <strong>Chapter 1 Badge Unlocked!</strong> Open your Mastery Profile in the top bar to view your certificate.
            </span>
          </div>
        )}
      </div>

      <ParsonsPuzzle
        puzzle={CHAPTER_1_PARSONS}
        alreadySolved={solvedParsons}
        onSolved={onParsonsSolved}
      />

      <div className="boss-lab-wrap">
        <div className="boss-lab-head">
          <h2>Final Boss: {CHAPTER_1_BOSS.title}</h2>
          {solvedBoss && (
            <span className="parsons-done">
              <CheckCircle2 size={15} /> Completed (+100 XP)
            </span>
          )}
        </div>
        <PythonLab
          presets={[]}
          challenge={CHAPTER_1_BOSS}
          lessonId="ch1-boss"
          initialMode="challenge"
          theme={theme}
          onChallengeSolved={onBossSolved}
          onSolutionPeeked={onSolutionPeeked}
        />
      </div>
    </div>
  );
};
