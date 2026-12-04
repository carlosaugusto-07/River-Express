// src/types/product.ts

// Estrutura de dados que a API REAL retorna
export interface ProductResponse {
    id: number; 
    name: string;
    status: 'EM_USO' | 'INDISPONIVEL' | 'AGUARDANDO'; 
    material: 'PLASTICO' | 'PAPEL' | 'VIDRO' | 'METAL'; 

    capacity: number | null;
    width: number | null;
    height: number | null;
    shelfLife: string | null; 

    brand: string;
    model: string | null;
    description: string | null;
}

// ⭐️ ENUMS DE STATUS USADOS NO FRONT-END PARA FILTRAGEM
export const ProductStatusOptions = ['EM_USO', 'INDISPONIVEL', 'AGUARDANDO'] as const;
export type ProductStatus = typeof ProductStatusOptions[number]; // 'EM_USO' | 'INDISPONIVEL' | 'AGUARDANDO'

// ⭐️ ESTRUTURA PARA CRIAÇÃO (Payload de envio)
export interface ProductRequestAPI {
    name: string;
    status: ProductStatus;
    material: ProductResponse['material'];
    brand: string;
    // Campos opcionais na criação ou que podem ter valores padrão
    capacity?: number | null;
    width?: number | null;
    height?: number | null;
    description?: string | null;
    model?: string | null;
}