// src/types/userTypes.ts

// Tipos para as permissões de usuário que serão enviadas/exibidas no Frontend
// Corresponde à parte do nome do enum do Backend (Ex: ROLE_ADMIN -> ADMIN)
export type UserRole = 'ADMIN' | 'COMMON';
export const UserRoleOptions: UserRole[] = ['ADMIN', 'COMMON'];

// Tipagem para os dados de endereço que virão da API ViaCEP
export interface AddressData {
    cep: string;
    street: string; // logradouro
    complement: string; // complemento
    neighborhood: string; // bairro
    city: string; // localidade
    state: string; // uf
}

// Estrutura de dados esperada pelo Formulário (Todos os campos são strings do input)
export interface UserFormState {
    name: string;
    email: string;
    password: string; 
    role: UserRole;
    
    // Dados de Endereço
    cep: string;
    street: string;
    number: string; // Número é string no formulário, convertido para Number no Service
    complement?: string | null;
    neighborhood: string;
    city: string;
    state: string;
}

// Estrutura do Payload de Resposta do Backend (após criação)
export interface UserResponseAPI {
    id: number;
    name: string;
    email: string;
    // As roles virão como um array de strings limpas (ex: ["ADMIN"])
    roles: string[]; 
    address: {
        cep: string;
        street: string;
        number: number; 
        complement: string | null;
        city: string;
        state: string;
    };
}