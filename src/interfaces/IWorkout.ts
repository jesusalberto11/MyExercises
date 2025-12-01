import type { IExercise } from './IExercise';

export interface IWorkout {
  id: string;
  user_id: number;
  date: string;
  notes: string | null;
  state: string;
  created_at: string;
}

export interface IExerciseSet {
  id: string;
  workout_id: string;
  exercise_id: string;
  reps: number;
  weight: number;
  set_order: number;
  created_at: string;
}

export interface IExerciseSetWithExercise extends IExerciseSet {
  exercise: IExercise;
}

export interface IWorkoutWithSets extends IWorkout {
  sets: IExerciseSetWithExercise[];
}

export interface ISetInput {
  exercise_id: string;
  reps: number;
  weight: number;
  set_order: number;
}

export interface IWorkoutCreate {
  date: string;
  notes?: string;
  sets: ISetInput[];
}
