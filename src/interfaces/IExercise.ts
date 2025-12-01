export interface IExercise {
  id: string;
  name: string;
  muscle_group: string | null;
  user_id: number;
  state: string;
  created_at: string;
}

export interface IExerciseCreate {
  name: string;
  muscle_group?: string;
}

export interface IExerciseUpdate {
  exerciseId: string;
  name?: string;
  muscle_group?: string;
  state?: string;
}
