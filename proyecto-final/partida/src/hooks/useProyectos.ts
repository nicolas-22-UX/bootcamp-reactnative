import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import type { NuevoProyecto, Proyecto } from '../types';

export const claves = {
  todos: ['proyectos'] as const,
  detalle: (id: number) => ['proyectos', id] as const,
};

export function useLista() {
  return useQuery({
    queryKey: claves.todos,
    queryFn: async () => (await api.get<Proyecto[]>('/proyectos')).data,
  });
}

export function useDetalle(id: number) {
  return useQuery({
    queryKey: claves.detalle(id),
    queryFn: async () => (await api.get<Proyecto>(`/proyectos/${id}`)).data,
  });
}

export function useCrear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (nuevo: NuevoProyecto) => (await api.post<Proyecto>('/proyectos', nuevo)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos }),
  });
}
