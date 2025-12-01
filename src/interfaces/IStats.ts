export interface IExerciseHistory {
  date: string;
  max_weight: number;
  total_reps: number;
  total_sets: number;
  total_volume: number;
}

export interface ICalendarData {
  date: string;
  workout_count: number;
  total_sets: number;
}

export interface ISummary {
  period: string;
  workout_count: number;
  total_sets: number;
  total_volume: number;
  unique_exercises: number;
}
