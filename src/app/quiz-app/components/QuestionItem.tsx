'use client';

import { useState } from 'react';
import {
  MultipleChoiceQuestion,
  ShortAnswerQuestion,
  LongAnswerQuestion,
  QuestionType,
  MultipleChoiceFormData,
  ShortAnswerFormData,
  LongAnswerFormData,
} from '@/lib/quizTypes';
import QuestionForm from './QuestionForm';

interface QuestionItemProps {
  question: MultipleChoiceQuestion | ShortAnswerQuestion | LongAnswerQuestion;
  type: QuestionType;
  index: number;
  total: number;
  onUpdate: (data: MultipleChoiceFormData | ShortAnswerFormData | LongAnswerFormData) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default function QuestionItem({
  question,
  type,
  index,
  total,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: QuestionItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this question?')) {
      onDelete();
    }
  };

  const handleSave = (data: MultipleChoiceFormData | ShortAnswerFormData) => {
    onUpdate(data);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <QuestionForm
        type={type}
        existingQuestion={question}
        onSave={handleSave}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  const isMultipleChoice = type === 'multiplechoice' && 'choices' in question;
  const isShortAnswer = type === 'shortanswer' && 'answer' in question && !('totalPoints' in question);
  const isLongAnswer = type === 'longanswer' && 'answer' in question && 'totalPoints' in question;

  return (
    <div className="p-4 bg-paper rounded-lg border-2 border-primary/20 mb-3">
      <div className="flex gap-3">
        {/* Reorder buttons */}
        <div className="flex flex-col gap-1">
          <button
            onClick={onMoveUp}
            disabled={index === 0}
            className="px-2 py-1 bg-text-primary/10 text-text-primary rounded hover:bg-text-primary/20 disabled:opacity-30 disabled:cursor-not-allowed text-xs"
            title="Move up"
          >
            ▲
          </button>
          <button
            onClick={onMoveDown}
            disabled={index === total - 1}
            className="px-2 py-1 bg-text-primary/10 text-text-primary rounded hover:bg-text-primary/20 disabled:opacity-30 disabled:cursor-not-allowed text-xs"
            title="Move down"
          >
            ▼
          </button>
        </div>

        {/* Question content */}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <p className="font-semibold text-secondary">
              {index + 1}. {question.question}
            </p>
            <span className="text-xs px-2 py-1 bg-accent-orange/20 text-text-primary rounded">
              {type === 'multiplechoice' ? 'Multiple Choice' : type === 'shortanswer' ? 'Short Answer' : 'Long Answer'}
            </span>
          </div>

          {isMultipleChoice && (
            <div className="mt-2 text-sm">
              <p className="text-success font-medium whitespace-pre-wrap">✓ {question.choices.correct}</p>
              {question.choices.incorrect.map((option, idx) => (
                <p key={idx} className="text-danger whitespace-pre-wrap">✗ {option}</p>
              ))}
            </div>
          )}

          {isShortAnswer && (
            <div className="mt-2 text-sm">
              <p className="text-success font-medium whitespace-pre-wrap">Answer: {question.answer}</p>
            </div>
          )}

          {isLongAnswer && (
            <div className="mt-2 text-sm">
              <p className="text-success font-medium whitespace-pre-wrap">Answer: {question.answer}</p>
              <p className="text-primary font-medium mt-1">Total Points: {question.totalPoints}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-accent-blue text-on-accent text-sm rounded hover:bg-accent-blue/90"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-danger text-on-status text-sm rounded hover:bg-danger/90"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
