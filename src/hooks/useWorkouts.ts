import { useState, useCallback, useRef } from 'react';
import { workoutService } from '../models/workouts/workoutService';
import type { IWorkoutWithSets, IWorkoutCreate } from '../interfaces';

export const useWorkouts = () => {
  const [workouts, setWorkouts] = useState<IWorkoutWithSets[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchWorkouts = useCallback(async (force = false, page = 1, limit = 10) => {
    if (fetchedRef.current && !force) return;
    fetchedRef.current = true;

    setLoading(true);
    setError(null);
    const response = await workoutService.getAll(page, limit);
    if (response.success) {
      setWorkouts(response.data.data);
    } else {
      setError(response.message);
    }
    setLoading(false);
  }, []);

  const createWorkout = async (data: IWorkoutCreate) => {
    const response = await workoutService.create(data);
    if (response.success) {
      setWorkouts((prev) => [response.data, ...prev]);
      return { success: true, data: response.data };
    }
    return { success: false, message: response.message };
  };

  const deleteWorkout = async (workoutId: string) => {
    const response = await workoutService.delete(workoutId);
    if (response.success) {
      setWorkouts((prev) => prev.filter((w) => w.id !== workoutId));
      return { success: true };
    }
    return { success: false, message: response.message };
  };

  const refetch = () => fetchWorkouts(true);

  return {
    workouts,
    loading,
    error,
    fetchWorkouts,
    createWorkout,
    deleteWorkout,
    refetch,
  };
};
