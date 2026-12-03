export interface ExerciseSet {
  targetReps: string;
  targetWeight?: number;
  completed?: boolean;
  actualWeight?: number;
  actualReps?: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: ExerciseSet[];
  notes?: string;
  photoUrl: string;
  equipment?: string;
}

export interface DayPlan {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  exercises: Exercise[];
  notes?: string;
}

export interface WorkoutHistory {
  id: string;
  date: string;
  day: string;
  exercises: Exercise[];
  completed: boolean;
  notes?: string;
}

export interface WeighIn {
  id: string;
  date: string;
  weight: number;
  waist?: number;
  notes?: string;
}

export interface Settings {
  startingWeight?: number;
  currentWeight?: number;
  goalWeight?: number;
  heightFeet?: number;
  heightInches?: number;
  weightUnit: 'lbs' | 'kg';
  measurementUnit: 'in' | 'cm';
  progressionPreference: 'reps-first' | 'weight-first';
  dailyStepGoal?: number;
  injuriesOrAvoid?: string;
}

export interface WorkoutPlan {
  days: DayPlan[];
  settings: Settings;
}

export interface AppData {
  workoutPlan: WorkoutPlan;
  history: WorkoutHistory[];
  weighIns: WeighIn[];
  version: number;
}
