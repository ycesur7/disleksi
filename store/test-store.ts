import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { TestState, TestResult } from '@/types';

export const useTestStore = create<TestState>()(
  persist(
    (set) => ({
      currentTest: null,
      currentQuestionIndex: 0,
      answers: [],
      startTime: 0,
      results: [],
      
      addAnswer: (answer) =>
        set((state) => ({
          answers: [...state.answers, answer],
        })),
      
      nextQuestion: () =>
        set((state) => ({
          currentQuestionIndex: state.currentQuestionIndex + 1,
        })),
      
      startTest: (type) =>
        set({
          currentTest: type,
          currentQuestionIndex: 0,
          answers: [],
          startTime: Date.now(),
        }),
      
      saveResult: (result) =>
        set((state) => ({
          results: [...state.results, result],
          currentTest: null,
          currentQuestionIndex: 0,
          answers: [],
        })),
      
      reset: () =>
        set({
          currentTest: null,
          currentQuestionIndex: 0,
          answers: [],
          startTime: 0,
        }),
    }),
    {
      name: 'dysdiag-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
