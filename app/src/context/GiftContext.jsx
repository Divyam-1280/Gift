import { createContext, useContext, useState, useCallback } from 'react';
import { generateGiftSuggestions } from '../services/gemini';

const GiftContext = createContext(null);

const initialAnswers = {
  recipientName: '',
  relationship: '',
  occasion: '',
  customOccasion: '',
  personality: [],
  interests: [],
  customInterests: '',
  memories: '',
  special: '',
  budget: '',
  delivery: '',
};

export function GiftProvider({ children }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('landing');

  const updateAnswer = useCallback((key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStep(prev => prev + 1);
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  }, []);

  const goToStep = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  const generateGifts = useCallback(async () => {
    setIsLoading(true);
    setView('loading');
    setError(null);

    try {
      const gifts = await generateGiftSuggestions(answers);
      setResults(gifts);
      setView('results');
    } catch (err) {
      console.error('Gemini API Error:', err);
      setError('Failed to generate gift suggestions. Please try again.');
      setView('questionnaire');
    } finally {
      setIsLoading(false);
    }
  }, [answers]);

  const startOver = useCallback(() => {
    setCurrentStep(0);
    setAnswers(initialAnswers);
    setResults(null);
    setError(null);
    setView('landing');
  }, []);

  const startQuestionnaire = useCallback(() => {
    setView('questionnaire');
  }, []);

  const value = {
    currentStep,
    answers,
    results,
    isLoading,
    error,
    view,
    setView,
    updateAnswer,
    nextStep,
    prevStep,
    goToStep,
    generateGifts,
    startOver,
    startQuestionnaire,
  };

  return (
    <GiftContext.Provider value={value}>
      {children}
    </GiftContext.Provider>
  );
}

export function useGift() {
  const context = useContext(GiftContext);
  if (!context) {
    throw new Error('useGift must be used within a GiftProvider');
  }
  return context;
}
