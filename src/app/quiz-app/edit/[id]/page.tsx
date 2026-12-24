'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useQuizzes } from '@/lib/useQuizzes';
import {
    QuestionType,
    MultipleChoiceFormData,
    ShortAnswerFormData,
    LongAnswerFormData,
} from '@/lib/quizTypes';
import QuestionForm from '../../components/QuestionForm';
import QuestionItem from '../../components/QuestionItem';
import QuestionImportModal from '../../components/QuestionImportModal';

export default function EditQuizPage() {
    const router = useRouter();
    const params = useParams();
    const quizId = params.id as string;

    const {
        getQuiz,
        updateQuiz,
        addMultipleChoiceQuestion,
        addShortAnswerQuestion,
        addLongAnswerQuestion,
        updateQuestion,
        deleteQuestion,
        reorderQuestions,
        isLoaded,
    } = useQuizzes();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [addingQuestionType, setAddingQuestionType] = useState<QuestionType | null>(null);
    const [isEditingMetadata, setIsEditingMetadata] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);

    const quiz = isLoaded ? getQuiz(quizId) : null;

    useEffect(() => {
        if (quiz) {
            setTitle(quiz.title);
            setDescription(quiz.description || '');
        }
    }, [quiz]);

    if (!quiz) {
        return (
            <div className="min-h-screen bg-background py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="neon-title text-4xl font-bold text-secondary mb-8">Quiz Not Found</h1>
                    <button
                        onClick={() => router.push('/quiz-app')}
                        className="px-6 py-3 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary/90"
                    >
                        Back to Quizzes
                    </button>
                </div>
            </div>
        );
    }

    const handleUpdateMetadata = () => {
        if (!title.trim()) {
            alert('Please enter a quiz title');
            return;
        }
        updateQuiz(quizId, {
            title: title.trim(),
            description: description.trim() || undefined,
        });
        setIsEditingMetadata(false);
    };

    const handleAddQuestion = (data: MultipleChoiceFormData | ShortAnswerFormData | LongAnswerFormData) => {
        if (addingQuestionType === 'multiplechoice' && 'correct' in data && 'incorrect' in data) {
            addMultipleChoiceQuestion(quizId, data.question, data.correct, data.incorrect);
        } else if (addingQuestionType === 'shortanswer' && 'answer' in data && !('totalPoints' in data)) {
            addShortAnswerQuestion(quizId, data.question, data.answer);
        } else if (addingQuestionType === 'longanswer' && 'answer' in data && 'totalPoints' in data) {
            addLongAnswerQuestion(quizId, data.question, data.answer, data.totalPoints);
        }
        setAddingQuestionType(null);
    };

    const handleUpdateQuestion = (questionId: string, type: QuestionType, data: MultipleChoiceFormData | ShortAnswerFormData | LongAnswerFormData) => {
        if (type === 'multiplechoice' && 'correct' in data && 'incorrect' in data) {
            updateQuestion(quizId, questionId, type, {
                question: data.question,
                choices: {
                    correct: data.correct,
                    incorrect: data.incorrect,
                },
            });
        } else if (type === 'shortanswer' && 'answer' in data && !('totalPoints' in data)) {
            updateQuestion(quizId, questionId, type, {
                question: data.question,
                answer: data.answer,
            });
        } else if (type === 'longanswer' && 'answer' in data && 'totalPoints' in data) {
            updateQuestion(quizId, questionId, type, {
                question: data.question,
                answer: data.answer,
                totalPoints: data.totalPoints,
            });
        }
    };

    const handleDeleteQuestion = (questionId: string, type: QuestionType) => {
        deleteQuestion(quizId, questionId, type);
    };

    const handleReorder = (questionId: string, type: QuestionType, direction: 'up' | 'down') => {
        reorderQuestions(quizId, type, questionId, direction);
    };

    const handleImportQuestions = (data: {
        multiplechoice?: Array<{ question: string; choices: { correct: string; incorrect: string[] } }>;
        shortanswer?: Array<{ question: string; answer: string }>;
        longanswer?: Array<{ question: string; answer: string; totalPoints: number }>;
    }) => {
        // Get current quiz state
        const currentQuiz = getQuiz(quizId);
        if (!currentQuiz) return;

        // Build new question arrays by appending imported questions
        const newMultipleChoice = [...currentQuiz.questions.multiplechoice];
        const newShortAnswer = [...currentQuiz.questions.shortanswer];
        const newLongAnswer = [...currentQuiz.questions.longanswer];

        let importedCount = 0;

        // Import multiple choice questions
        if (data.multiplechoice) {
            for (const q of data.multiplechoice) {
                newMultipleChoice.push({
                    id: `mc-${Date.now()}-${Math.random().toString(36).substring(2, 9)}-${importedCount}`,
                    question: q.question,
                    choices: q.choices,
                    order: newMultipleChoice.length,
                });
                importedCount++;
            }
        }

        // Import short answer questions
        if (data.shortanswer) {
            for (const q of data.shortanswer) {
                newShortAnswer.push({
                    id: `sa-${Date.now()}-${Math.random().toString(36).substring(2, 9)}-${importedCount}`,
                    question: q.question,
                    answer: q.answer,
                    order: newShortAnswer.length,
                });
                importedCount++;
            }
        }

        // Import long answer questions
        if (data.longanswer) {
            for (const q of data.longanswer) {
                newLongAnswer.push({
                    id: `la-${Date.now()}-${Math.random().toString(36).substring(2, 9)}-${importedCount}`,
                    question: q.question,
                    answer: q.answer,
                    totalPoints: q.totalPoints,
                    order: newLongAnswer.length,
                });
                importedCount++;
            }
        }

        // Single state update with all imported questions
        updateQuiz(quizId, {
            questions: {
                multiplechoice: newMultipleChoice,
                shortanswer: newShortAnswer,
                longanswer: newLongAnswer,
            },
        });

        setShowImportModal(false);
        alert(`Successfully imported ${importedCount} question${importedCount !== 1 ? 's' : ''}!`);
    };

    return (
        <div className="min-h-screen bg-background py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="neon-title text-4xl font-bold text-secondary mb-8">Edit Quiz</h1>

                {/* Quiz Metadata */}
                <div className="mb-6 p-6 bg-paper rounded-lg border-2 border-primary/20">
                    {isEditingMetadata ? (
                        <>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Quiz Title *</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full p-3 border-2 border-primary/20 rounded-lg focus:border-primary focus:outline-none bg-background text-text-primary"
                                    placeholder="Enter quiz title..."
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Description (optional)</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full p-3 border-2 border-primary/20 rounded-lg focus:border-primary focus:outline-none bg-background text-text-primary"
                                    rows={3}
                                    placeholder="Enter quiz description..."
                                />
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleUpdateMetadata}
                                    className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => {
                                        setTitle(quiz.title);
                                        setDescription(quiz.description || '');
                                        setIsEditingMetadata(false);
                                    }}
                                    className="px-4 py-2 bg-text-primary/10 text-text-primary rounded-lg hover:bg-text-primary/20"
                                >
                                    Cancel
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-2xl font-bold text-secondary">{quiz.title}</h2>
                                    {quiz.description && (
                                        <p className="text-text-secondary mt-2">{quiz.description}</p>
                                    )}
                                    <p className="text-sm text-text-secondary mt-2">
                                        Total questions: {quiz.questions.multiplechoice.length + quiz.questions.shortanswer.length + quiz.questions.longanswer.length}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsEditingMetadata(true)}
                                    className="px-4 py-2 bg-accent-blue text-on-accent rounded-lg hover:bg-accent-blue/90"
                                >
                                    Edit Info
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* Add Question Section */}
                <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary mb-4">Add a Question:</h3>

                    {!addingQuestionType ? (
                        <>
                            <div className="flex gap-4 mb-4">
                                <button
                                    onClick={() => setAddingQuestionType('multiplechoice')}
                                    className="px-6 py-3 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary/90"
                                >
                                    Multiple Choice
                                </button>
                                <button
                                    onClick={() => setAddingQuestionType('shortanswer')}
                                    className="px-6 py-3 bg-accent-orange text-on-accent font-semibold rounded-lg hover:bg-accent-orange/90"
                                >
                                    Short Answer
                                </button>
                                <button
                                    onClick={() => setAddingQuestionType('longanswer')}
                                    className="px-6 py-3 bg-secondary text-on-secondary font-semibold rounded-lg hover:bg-secondary/90"
                                >
                                    Long Answer
                                </button>
                            </div>
                            <div className="pt-4 border-t border-primary/10">
                                <button
                                    onClick={() => setShowImportModal(true)}
                                    className="px-6 py-3 bg-accent-blue text-on-accent font-semibold rounded-lg hover:bg-accent-blue/90"
                                >
                                    Import JSON
                                </button>
                            </div>
                        </>
                    ) : (
                        <QuestionForm
                            type={addingQuestionType}
                            onSave={handleAddQuestion}
                            onCancel={() => setAddingQuestionType(null)}
                        />
                    )}
                </div>

                {/* Import Modal */}
                {showImportModal && (
                    <QuestionImportModal
                        onImport={handleImportQuestions}
                        onCancel={() => setShowImportModal(false)}
                    />
                )}

                {/* Multiple Choice Questions */}
                {quiz.questions.multiplechoice.length > 0 && (
                    <div className="mb-6">
                        <h3 className="text-xl font-semibold text-primary mb-4">
                            Multiple Choice Questions ({quiz.questions.multiplechoice.length})
                        </h3>
                        {quiz.questions.multiplechoice
                            .sort((a, b) => a.order - b.order)
                            .map((q, index) => (
                                <QuestionItem
                                    key={q.id}
                                    question={q}
                                    type="multiplechoice"
                                    index={index}
                                    total={quiz.questions.multiplechoice.length}
                                    onUpdate={(data) => handleUpdateQuestion(q.id, 'multiplechoice', data)}
                                    onDelete={() => handleDeleteQuestion(q.id, 'multiplechoice')}
                                    onMoveUp={() => handleReorder(q.id, 'multiplechoice', 'up')}
                                    onMoveDown={() => handleReorder(q.id, 'multiplechoice', 'down')}
                                />
                            ))}
                    </div>
                )}

                {/* Short Answer Questions */}
                {quiz.questions.shortanswer.length > 0 && (
                    <div className="mb-6">
                        <h3 className="text-xl font-semibold text-primary mb-4">
                            Short Answer Questions ({quiz.questions.shortanswer.length})
                        </h3>
                        {quiz.questions.shortanswer
                            .sort((a, b) => a.order - b.order)
                            .map((q, index) => (
                                <QuestionItem
                                    key={q.id}
                                    question={q}
                                    type="shortanswer"
                                    index={index}
                                    total={quiz.questions.shortanswer.length}
                                    onUpdate={(data) => handleUpdateQuestion(q.id, 'shortanswer', data)}
                                    onDelete={() => handleDeleteQuestion(q.id, 'shortanswer')}
                                    onMoveUp={() => handleReorder(q.id, 'shortanswer', 'up')}
                                    onMoveDown={() => handleReorder(q.id, 'shortanswer', 'down')}
                                />
                            ))}
                    </div>
                )}

                {/* Long Answer Questions */}
                {quiz.questions.longanswer.length > 0 && (
                    <div className="mb-6">
                        <h3 className="text-xl font-semibold text-primary mb-4">
                            Long Answer Questions ({quiz.questions.longanswer.length})
                        </h3>
                        {quiz.questions.longanswer
                            .sort((a, b) => a.order - b.order)
                            .map((q, index) => (
                                <QuestionItem
                                    key={q.id}
                                    question={q}
                                    type="longanswer"
                                    index={index}
                                    total={quiz.questions.longanswer.length}
                                    onUpdate={(data) => handleUpdateQuestion(q.id, 'longanswer', data)}
                                    onDelete={() => handleDeleteQuestion(q.id, 'longanswer')}
                                    onMoveUp={() => handleReorder(q.id, 'longanswer', 'up')}
                                    onMoveDown={() => handleReorder(q.id, 'longanswer', 'down')}
                                />
                            ))}
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push('/quiz-app')}
                        className="px-8 py-3 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary/90"
                    >
                        Done Editing
                    </button>
                </div>
            </div>
        </div>
    );
}
