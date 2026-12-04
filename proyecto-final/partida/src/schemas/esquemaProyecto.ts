import { z } from 'zod';
import { CATEGORIAS } from '../config';

export const esquemaProyecto = z.object({
  nombre: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  cliente: z.string().trim().min(2, 'Obligatorio'),
  presupuesto: z.number({ error: 'Debe ser un número' }).min(0, 'No puede ser negativo'),
  estado: z.enum(CATEGORIAS, { error: 'Elige una opción' }),
});

/** Lo que escribe el formulario */
export type EntradaProyecto = z.input<typeof esquemaProyecto>;
/** Lo que sale validado */
export type SalidaProyecto = z.output<typeof esquemaProyecto>;
