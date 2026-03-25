import { create } from 'zustand';

interface WorkoutState {
  isActive: boolean;
  currentProgramId: string | null;
  currentExerciseIndex: number;
  currentSet: number;
  isResting: boolean;
  elapsedTime: number; // in seconds
  startWorkout: (programId: string) => void;
  nextExercise: () => void;
  nextSet: () => void;
  startRest: () => void;
  endRest: () => void;
  tickTimer: () => void;
  endWorkout: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
  isActive: false,
  currentProgramId: null,
  currentExerciseIndex: 0,
  currentSet: 1,
  isResting: false,
  elapsedTime: 0,
  
  startWorkout: (programId) => set({ 
    isActive: true, 
    currentProgramId: programId, 
    currentExerciseIndex: 0, 
    currentSet: 1, 
    isResting: false, 
    elapsedTime: 0 
  }),
  
  nextExercise: () => set((state) => ({ 
    currentExerciseIndex: state.currentExerciseIndex + 1,
    currentSet: 1,
    isResting: false
  })),
  
  nextSet: () => set((state) => ({
    currentSet: state.currentSet + 1,
    isResting: false
  })),
  
  startRest: () => set({ isResting: true }),
  endRest: () => set({ isResting: false }),
  tickTimer: () => set((state) => ({ elapsedTime: state.elapsedTime + 1 })),
  
  endWorkout: () => set({ 
    isActive: false, 
    currentProgramId: null, 
    currentExerciseIndex: 0, 
    currentSet: 1, 
    isResting: false, 
    elapsedTime: 0 
  }),
}));
