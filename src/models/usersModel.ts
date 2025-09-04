import { z } from 'zod';

export const schemaUsers = z
  .object({
    username: z.string().min(3, 'El nombre el obligarotio'),
    password: z.string().min(6, 'La contraseña es obligatoria'),
    confirmPassword: z.string().min(6, 'La confirmacion es obligatoria'),
    status: z.string().min(6, 'El estado es obligatorio'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

export type UsersFormValues = z.infer<typeof schemaUsers>;
