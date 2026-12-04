import { z } from "zod";

// =========================================================
// 1. Tipos de ENUMs (Backend)
// =========================================================
export const ProductStatusOptions = ['EM_USO', 'INDISPONIVEL', 'AGUARDANDO'] as const;
export type ProductStatus = typeof ProductStatusOptions[number];

export const ProductMaterialOptions = ['PLASTICO', 'PAPEL', 'VIDRO', 'METAL'] as const;
export type ProductMaterial = typeof ProductMaterialOptions[number];

// =========================================================
// 2. Opções de Exibição (Frontend)
// =========================================================
export const STATUS_OPTIONS = ProductStatusOptions.map(s => s.replace('_', ' ')); 
export const MATERIAL_OPTIONS = ProductMaterialOptions.map(m => m.toUpperCase());

// =========================================================
// 4. Esquema Zod (Validação do Formulário)
// =========================================================

export const productSchema = z.object({
    // NOVO CAMPO: ID (string, opcional, para edição)
    id: z.string().optional(),
    
    // CAMPOS OBRIGATÓRIOS
    name: z.string().min(3, "Nome é obrigatório e deve ter no mínimo 3 caracteres."),
    brand: z.string().min(1, "Marca é obrigatória."),
    
    // ENUMS (O valor no formulário deve ser o ENUM do backend)
    status: z.enum(ProductStatusOptions, { message: "Status inválido." }),
    material: z.enum(ProductMaterialOptions, { message: "Material inválido." }),
    
    // CAMPOS NUMÉRICOS/OPCIONAIS (STRINGS no formulário, convertidos para NUMBER | NULL)
    
    // capacity: Deve ser um número maior que 0. Se for vazio, vira undefined.
    capacity: z.string()
        .refine(val => val === '' || !isNaN(Number(val)), "Capacidade deve ser um número válido.")
        .transform(val => val === '' ? undefined : Number(val))
        .pipe(z.number().min(0, "Deve ser positivo.").optional()),

    // width/height: Mesmo tratamento
    width: z.string()
        .refine(val => val === '' || !isNaN(Number(val)), "Largura deve ser um número válido.")
        .transform(val => val === '' ? undefined : Number(val))
        .pipe(z.number().min(0, "Deve ser positivo.").optional()),

    height: z.string()
        .refine(val => val === '' || !isNaN(Number(val)), "Altura deve ser um número válido.")
        .transform(val => val === '' ? undefined : Number(val))
        .pipe(z.number().min(0, "Deve ser positivo.").optional()),
        
    // shelfLife: Mantido como string opcional (string vazia ou string com número)
    shelfLife: z.string()
        .refine(val => val === '' || !isNaN(Number(val)), "Validade deve ser um número de dias válido.")
        .optional(), 

    // CAMPOS DE TEXTO OPCIONAIS
    model: z.string().optional().or(z.literal("")), // Permite string ou string vazia
    description: z.string().optional().or(z.literal("")),
}).strict();

// =========================================================
// 5. Tipo do Formulário (Baseado no Esquema)
// =========================================================

export type ProductFormState = z.infer<typeof productSchema>;