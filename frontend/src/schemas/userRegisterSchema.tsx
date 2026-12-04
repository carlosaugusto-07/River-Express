import z from "zod";

export const userRegisterSchema = z.object({
name: z.string().min(3, "Nome obrigatório"),
email: z.string().email("Email inválido"),
password: z.string().min(6, "Mínimo 6 caracteres"),
role: z.enum(["ADMIN", "USER"]),


cep: z.string().min(8, "CEP inválido"),
street: z.string().min(1, "Rua obrigatória"),
number: z.coerce
.number()
.int("Número inteiro")
.positive("Número positivo"),
complement: z.string().nullable().optional(),
neighborhood: z.string().min(1, "Bairro obrigatório"),
city: z.string().min(1, "Cidade obrigatória"),
state: z.string().length(2, "UF inválida"),
});


export type UserFormData = z.infer<typeof userRegisterSchema>;