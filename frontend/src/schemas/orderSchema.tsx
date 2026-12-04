import { z } from "zod";

export const orderSchema = z.object({
  productId: z.string().min(1, "Selecione um produto."),
  quantity: z.coerce.number().min(1, "Informe uma quantidade válida."),
  observation: z.string().optional(),
});

export type OrderFormData = z.infer<typeof orderSchema>;
