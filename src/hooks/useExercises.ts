import { useState, useCallback, useRef } from 'react';
import { exerciseService } from '../models/exercises/exerciseService';
import type { IExercise, IExerciseCreate, IExerciseUpdate } from '../interfaces';

export const useExercises = () => {
  const [exercises, setExercises] = useState<IExercise[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchExercises = useCallback(async (force = false) => {
    if (fetchedRef.current && !force) return;
    fetchedRef.current = true;

    setLoading(true);
    setError(null);
    const response = await exerciseService.getAll();
    if (response.success) {
      setExercises(response.data.data);
    } else {
      setError(response.message);
    }
    setLoading(false);
  }, []);

  const createExercise = async (data: IExerciseCreate) => {
    const response = await exerciseService.create(data);
    if (response.success) {
      setExercises((prev) => [...prev, response.data]);
      return { success: true };
    }
    return { success: false, message: response.message };
  };

  const updateExercise = async (data: IExerciseUpdate) => {
    const response = await exerciseService.update(data);
    if (response.success) {
      setExercises((prev) =>
        prev.map((e) => (e.id === data.exerciseId ? response.data : e))
      );
      return { success: true };
    }
    return { success: false, message: response.message };
  };

  const deleteExercise = async (exerciseId: string) => {
    const response = await exerciseService.delete(exerciseId);
    if (response.success) {
      setExercises((prev) => prev.filter((e) => e.id !== exerciseId));
      return { success: true };
    }
    return { success: false, message: response.message };
  };

  const refetch = () => fetchExercises(true);

  return {
    exercises,
    loading,
    error,
    fetchExercises,
    createExercise,
    updateExercise,
    deleteExercise,
    refetch,
  };
};
