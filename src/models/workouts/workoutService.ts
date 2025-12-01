import { api } from '../../helpers';
import type {
  IApiResponse,
  IPaginatedResponse,
  IWorkoutWithSets,
  IWorkoutCreate,
  ISetInput,
  IExerciseHistory,
  ICalendarData,
  ISummary,
} from '../../interfaces';

export const workoutService = {
  create: (data: IWorkoutCreate) =>
    api.post<IApiResponse<IWorkoutWithSets>>('/exercises/workouts/create', data),

  update: (workoutId: string, data: { date?: string; notes?: string; state?: string }) =>
    api.put<IApiResponse<IWorkoutWithSets>>('/exercises/workouts/update', { workoutId, ...data }),

  delete: (workoutId: string) =>
    api.delete<IApiResponse<null>>('/exercises/workouts/delete', { workoutId }),

  get: (workoutId: string) =>
    api.post<IApiResponse<IWorkoutWithSets>>('/exercises/workouts/get', { workoutId }),

  getAll: (page = 1, limit = 10) =>
    api.post<IApiResponse<IPaginatedResponse<IWorkoutWithSets>>>('/exercises/workouts/getAll', { page, limit }),

  addSets: (workoutId: string, sets: ISetInput[]) =>
    api.post<IApiResponse<IWorkoutWithSets>>('/exercises/sets/add', { workoutId, sets }),

  deleteSets: (workoutId: string, setIds: string[]) =>
    api.delete<IApiResponse<null>>('/exercises/sets/delete', { workoutId, setIds }),

  updateSet: (setId: string, data: { reps?: number; weight?: number }) =>
    api.put<IApiResponse<null>>('/exercises/sets/update', { setId, ...data }),
};

export const statsService = {
  history: (exerciseId: string, startDate: string, endDate: string) =>
    api.post<IApiResponse<IExerciseHistory[]>>('/exercises/stats/history', {
      exerciseId,
      startDate,
      endDate,
    }),

  calendar: (startDate: string, endDate: string) =>
    api.post<IApiResponse<ICalendarData[]>>('/exercises/stats/calendar', {
      startDate,
      endDate,
    }),

  summary: (period: 'week' | 'month' | 'year') =>
    api.post<IApiResponse<ISummary>>('/exercises/stats/summary', { period }),
};
