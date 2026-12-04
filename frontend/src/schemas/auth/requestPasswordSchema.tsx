import { z } from "zod";

export const requestPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "O email é obrigatório")
    .email("Insira um email válido"),
});

export type RequestPasswordData = z.infer<typeof requestPasswordSchema>;
