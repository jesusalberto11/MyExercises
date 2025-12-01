import { api } from '../../helpers';
import type { IApiResponse, IPaginatedResponse, IExercise, IExerciseCreate, IExerciseUpdate } from '../../interfaces';

export const exerciseService = {
  create: (data: IExerciseCreate) =>
    api.post<IApiResponse<IExercise>>('/exercises/create', data),

  update: (data: IExerciseUpdate) =>
    api.put<IApiResponse<IExercise>>('/exercises/update', data),

  delete: (exerciseId: string) =>
    api.delete<IApiResponse<null>>('/exercises/delete', { exerciseId }),

  get: (exerciseId: string) =>
    api.post<IApiResponse<IExercise>>('/exercises/get', { exerciseId }),

  getAll: (page = 1, limit = 50) =>
    api.post<IApiResponse<IPaginatedResponse<IExercise>>>('/exercises/getAll', { page, limit }),
};
