import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { CheckCircle2, XCircle, ArrowRight, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EnglishLevel } from '../types';

interface LevelQuizProps {
  onFinishQuiz?: (level: EnglishLevel) => void;
  inlineDisplay?: boolean;
}

export default function LevelQuiz({ onFinishQuiz, inlineDisplay = false }: LevelQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentIdx];

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    setIsSubmitted(true);
    const isCorrect = selectedOption === question.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setUserAnswers((prev) => [...prev, selectedOption]);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // Convert score to a CEFR Level matching the specs
  const calculateLevelResult = (finalScore: number): { level: EnglishLevel; name: string; desc: string; banner: string } => {
    if (finalScore <= 2) {
      return {
        level: 'A1',
        name: 'Débutant Absolu (A1)',
        desc: 'Vous possédez peu de bases ou des notions très éparses. Notre programme "Débutant Absolu" vous donnera toutes les clés sans vous presser.',
        banner: 'bg-amber-50 text-amber-800 border-amber-200'
      };
    } else if (finalScore <= 5) {
      return {
        level: 'A2',
        name: 'Élémentaire (A2)',
        desc: 'Vous pouvez formuler des phrases simples de base mais éprouvez de grandes difficultés à vous faire comprendre spontanément à l\'oral. L\'Immersion Orale est idéale pour vous débloquer !',
        banner: 'bg-emerald-50 text-emerald-800 border-emerald-200'
      };
    } else if (finalScore <= 7) {
      return {
        level: 'B1',
        name: 'Intermédiaire (B1)',
        desc: 'Vous comprenez l\'essentiel d\'un message clair mais le manque de vocabulaire et de réflexes oraux ralentit votre fluide professionnel.',
        banner: 'bg-blue-50 text-blue-800 border-blue-200'
      };
    } else if (finalScore <= 9) {
      return {
        level: 'B2',
        name: 'Intermédiaire Supérieur (B2)',
        desc: 'Vous communiquez avec aisance sur des sujets techniques mais avez besoin d\'affiner vos compétences managériales ou de viser une certification d\'élite.',
        banner: 'bg-indigo-50 text-indigo-800 border-indigo-200'
      };
    } else {
      return {
        level: 'C1',
        name: 'Avancé professionnel (C1)',
        desc: 'Félicitations ! Votre maîtrise de l\'anglais est excellente. Vous êtes prêt à préparer les meilleurs scores d\'IELTS ou à intégrer des cercles exécutifs.',
        banner: 'bg-purple-50 text-purple-800 border-purple-200'
      };
    }
  };

  const diagnosis = calculateLevelResult(score);

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setUserAnswers([]);
    setQuizFinished(false);
  };

  return (
    <div className={`w-full overflow-hidden ${inlineDisplay ? '' : 'bg-white rounded-2xl border border-gray-100 shadow-xl p-6 sm:p-8'}`} id="test-niveau-panel">
      {!quizFinished ? (
        <div id="quiz-active-state">
          {/* Progress bar */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">
              Question {currentIdx + 1} sur {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full font-sans">
              Score : {score} / {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="w-full h-1.5 bg-gray-100 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 mb-6 tracking-tight leading-relaxed font-sans" id="quiz-question-title">
            {question.text}
          </h3>

          {/* Option list */}
          <div className="space-y-3.5 mb-8" id="quiz-options-list">
            {question.options.map((option, idx) => {
              let btnClass = 'border-gray-200 hover:border-gray-300 hover:bg-gray-50';
              if (selectedOption === idx) {
                btnClass = 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-100';
              }

              if (isSubmitted) {
                if (idx === question.correctIndex) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if (selectedOption === idx) {
                  btnClass = 'border-rose-500 bg-rose-50 text-rose-900';
                } else {
                  btnClass = 'border-gray-100 bg-gray-50/30 opacity-70';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isSubmitted}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full p-4 text-left border-2 rounded-xl font-medium text-sm transition-all duration-200 flex justify-between items-center ${btnClass} cursor-pointer`}
                >
                  <span className="pr-4">{option}</span>
                  <div className="shrink-0">
                    {isSubmitted && idx === question.correctIndex && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    )}
                    {isSubmitted && selectedOption === idx && idx !== question.correctIndex && (
                      <XCircle className="w-5 h-5 text-rose-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation Box when submitted */}
          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gray-50 border border-gray-100 rounded-xl mb-6 flex gap-3 text-xs leading-relaxed text-gray-600"
              id="quiz-explanation-box"
            >
              <BookOpen className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-gray-800 block mb-1">Règle pédagogique :</span>
                {question.explanation}
              </div>
            </motion.div>
          )}

          {/* Action buttons */}
          <div className="flex gap-4">
            {!isSubmitted ? (
              <button
                disabled={selectedOption === null}
                onClick={handleSubmitAnswer}
                className="w-full bg-[#0B1945] text-white hover:bg-[#F4A300] hover:text-[#0B1945] disabled:opacity-50 disabled:hover:bg-[#0B1945] disabled:hover:text-white py-4 rounded-xl font-bold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                Valider ma réponse
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full bg-[#1A73E8] text-white hover:bg-blue-600 py-4 rounded-xl font-bold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Question suivante' : 'Voir mon résultat'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6"
          id="quiz-result-state"
        >
          <div className="inline-flex p-4 bg-blue-50 rounded-full mb-4">
            <CheckCircle2 className="w-12 h-12 text-[#1A73E8]" />
          </div>

          <h3 className="text-2.5xl font-black text-gray-900 mb-2 tracking-tight font-sans">
            Test de Niveau Terminée !
          </h3>
          <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">
            Votre rigueur a payé. Voici l'évaluation de vos compétences en anglais selon le calendrier CECRL européen :
          </p>

          <div className="text-5xl font-black text-[#F4A300] mb-6 font-mono tracking-tight bg-gray-50 py-4 max-w-xs mx-auto rounded-2xl border border-gray-100">
            {score} / 10
          </div>

          <div className={`p-5 rounded-2xl border mb-8 text-left max-w-lg mx-auto ${diagnosis.banner}`} id="quiz-recommendation-box">
            <div className="flex items-center gap-2.5 mb-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span className="font-extrabold text-sm uppercase tracking-wider font-sans">Diagnostic : {diagnosis.name}</span>
            </div>
            <p className="text-sm font-semibold leading-relaxed">
              {diagnosis.desc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" id="quiz-result-actions">
            <button
              onClick={resetQuiz}
              className="flex-1 py-3.5 px-4 border border-gray-200 text-gray-600 hover:text-gray-900 font-bold text-sm rounded-xl transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Recommencer le test
            </button>
            {onFinishQuiz && (
              <button
                onClick={() => onFinishQuiz(diagnosis.level)}
                className="flex-1 py-3.5 px-6 bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-sm rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Enregistrer & S'inscrire
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
