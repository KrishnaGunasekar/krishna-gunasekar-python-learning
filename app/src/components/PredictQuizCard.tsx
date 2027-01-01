import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { PredictQuiz } from '../types/course';
import { InlineCodeText } from './InlineCodeText';

interface Props {
  quizKey: string;
  quiz: PredictQuiz;
  alreadySolved: boolean;
  onSolved: (quizKey: string) => void;
}

export const PredictQuizCard: React.FC<Props> = ({ quizKey, quiz, alreadySolved, onSolved }) => {
  const [selected, setSelected] = useState<number | null>(alreadySolved ? quiz.correctIndex : null);

  const isCorrect = selected === quiz.correctIndex;

  const handlePick = (idx: number) => {
    setSelected(idx);
    if (idx === quiz.correctIndex && !alreadySolved) {
      onSolved(quizKey);
    }
  };

  return (
    <div className="predict-card">
      <div className="predict-head">
        <HelpCircle size={15} />
        <span>Predict the Output</span>
        <span className="predict-xp">{alreadySolved || isCorrect ? '✓ +15 XP' : '+15 XP'}</span>
      </div>
      <p className="predict-q">
        <InlineCodeText text={quiz.question} />
      </p>
      {quiz.code && (
        <pre className="predict-code">
          <code>{quiz.code}</code>
        </pre>
      )}
      <div className="predict-options">
        {quiz.options.map((opt, idx) => {
          const picked = selected === idx;
          const correctOpt = idx === quiz.correctIndex;
          let stateClass = '';
          if (selected !== null) {
            if (correctOpt) stateClass = 'correct';
            else if (picked) stateClass = 'wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={`predict-opt ${stateClass}`}
              onClick={() => handlePick(idx)}
            >
              <span>{opt}</span>
              {selected !== null && correctOpt && <CheckCircle2 size={14} />}
              {selected !== null && picked && !correctOpt && <XCircle size={14} />}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`predict-feedback ${isCorrect ? 'ok' : 'retry'}`}>
          {isCorrect ? 'Spot on! ' : 'Not quite — '}
          <InlineCodeText text={quiz.explanation} />
        </div>
      )}
    </div>
  );
};
