import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { apiClient } from '../services/api';
import type { CreateProjectPayload, Project } from '../types';

const key = ['projects'] as const;
const cacheKey = 'projects-cache-v1';
const projectSchema = z.object({ id: z.union([z.string(), z.number()]), name: z.string(), subtitle: z.string(), client: z.string(), status: z.enum(['active', 'warranty', 'paused']), deliveryDate: z.string(), budget: z.number().optional() });
export function useItems() {
  return useQuery({ queryKey: key, retry: false, queryFn: async (): Promise<{ projects: Project[]; offline: boolean }> => {
    try {
      const { data } = await apiClient.get<unknown>('/projects');
      const projects = z.array(projectSchema).parse(data);
      try { await AsyncStorage.setItem(cacheKey, JSON.stringify(projects)); } catch { /* La lista en red sigue disponible. */ }
      return { projects, offline: false };
    } catch (error) {
      if (!axios.isAxiosError(error) || error.response) throw error;
      const cached = await AsyncStorage.getItem(cacheKey);
      if (cached === null) throw error;
      return { projects: z.array(projectSchema).parse(JSON.parse(cached)), offline: true };
    }
  }});
}
export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation<Project, Error, CreateProjectPayload>({
    mutationFn: async payload => (await apiClient.post<Project>('/projects', payload)).data,
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: key }); },
  });
}
