// schemas/packagingSchema.ts (SIMPLIFICADO)

import { z } from "zod";

// --- Tipos de Dados ---

// Não há mais ENUMS para Material ou Status

// --- Schemas ---

export const packagingSchema = z.object({
  // Campos de Identificação
  name: z.string().min(3, "O nome da embalagem deve ter pelo menos 3 caracteres."),
  
  // Dimensões e Capacidade
  // Mantendo como string para permitir unidades (Ex: "500 ml", "200 g")
  capacity: z.string().min(1, "A capacidade (ml, g, L, kg) é obrigatória.").max(20, "Capacidade muito longa."),
  width: z.string().min(1, "Largura é obrigatória.").max(20, "Valor de largura muito longo."),
  height: z.string().min(1, "Altura é obrigatória.").max(20, "Valor de altura muito longo."),
  depth: z.string().optional().default(""), // Profundidade/diâmetro como opcional

  // Validade/Vida Útil
  // Mantendo como string para permitir unidades (Ex: "365 dias", "2 anos")
  shelfLife: z.string().min(1, "A validade/vida útil (Ex: '365 dias') é obrigatória.").max(50, "A validade é muito longa."),
  
  // Descrição/Uso
  description: z.string().max(300, "A descrição não pode exceder 300 caracteres.").optional().default(""),
});

// --- Exportando Tipos ---

export type PackagingFormState = z.infer<typeof packagingSchema>;