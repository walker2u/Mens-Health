import { create } from 'zustand';

interface UserState {
  isOnboardingComplete: boolean;
  isAuthenticated: boolean; // Has completed OTP
  hasPinSetup: boolean; // Has 4-digit PIN
  streak: number;
  xp: number;
  unlockedBadges: string[];
  quizAnswers: any;
  completeOnboarding: () => void;
  login: () => void;
  setupPin: () => void;
  addXp: (amount: number) => void;
  incrementStreak: () => void;
  saveQuizAnswers: (answers: any) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isOnboardingComplete: false,
  isAuthenticated: false,
  hasPinSetup: false,
  streak: 0,
  xp: 0,
  unlockedBadges: [],
  quizAnswers: null,
  completeOnboarding: () => set({ isOnboardingComplete: true }),
  login: () => set({ isAuthenticated: true }),
  setupPin: () => set({ hasPinSetup: true }),
  addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
  incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
  saveQuizAnswers: (answers) => set({ quizAnswers: answers }),
  logout: () => set({ 
    isAuthenticated: false, 
    isOnboardingComplete: false, 
    hasPinSetup: false,
    quizAnswers: null 
  }),
}));
