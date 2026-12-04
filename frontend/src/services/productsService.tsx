// src/services/productApi.ts

import api from "@/api/axios"; // Importa a instância configurada do Axios
import type { AxiosResponse } from "axios";
import type { ProductFormState } from "@/schemas/productSchema";
import type { ProductMaterial, ProductStatus } from "@/schemas/productSchema";

// =========================================================
// Tipos de Dados da API (Baseado no Spring Boot)
// =========================================================

// Estrutura do Payload de Requisição (O que o backend ProductRequest espera)
export interface ProductRequestAPI {
    name: string;
    status: ProductStatus;
    material: ProductMaterial;

    // Estes campos são Number ou Null
    capacity: number | null; 
    width: number | null;
    height: number | null;
    shelfLife: string | null; 

    brand: string;
    model: string | null;
    description: string | null;
}

// Estrutura do Payload de Resposta (O que o backend ProductResponse retorna)
export interface ProductResponseAPI extends ProductRequestAPI {
    id: number; // ID Long do Java
}

// =========================================================
// Mapeamento (Frontend Form -> Backend Request)
// =========================================================

/**
 * Mapeia o estado do formulário (com strings) para o formato 
 * esperado pelo backend (Number/Null e ENUMs em maiúsculo).
 */
const mapFormToRequest = (formData: ProductFormState): ProductRequestAPI => {
    
    // Função de limpeza para converter string vazia ou undefined para null, e para Number se possível
    const cleanNumber = (value: string | number | undefined): number | null => {
        if (value === "" || value === undefined) return null;
        const num = Number(value);
        return isNaN(num) ? null : num;
    };
    
    // Função de limpeza para converter string vazia ou undefined para null
    const cleanString = (value: string | undefined): string | null => {
        if (value === "" || value === undefined) return null;
        return value;
    };

    const request: ProductRequestAPI = { 
        name: formData.name,
        brand: formData.brand,
        
        // Converte Status/Material para ENUMs do backend (UPPERCASE_UNDERSCORE)
        status: (formData.status as string).toUpperCase().replace(' ', '_') as ProductStatus, 
        material: (formData.material as string).toUpperCase() as ProductMaterial,

        // Conversão de String do Formulário para Number | null
        capacity: cleanNumber(formData.capacity),
        width: cleanNumber(formData.width),
        height: cleanNumber(formData.height),
        
        // Conversão de String do Formulário para String | null
        shelfLife: cleanString(formData.shelfLife),
        model: cleanString(formData.model),
        description: cleanString(formData.description),
    };

    return request;
};

// =========================================================
// Funções CRUD
// =========================================================

export async function fetchProducts(): Promise<ProductResponseAPI[]> {
    const response: AxiosResponse<ProductResponseAPI[]> = await api.get("/api/products");
    return response.data;
}

export async function createProductAPI(formData: ProductFormState): Promise<ProductResponseAPI> {
    const requestPayload = mapFormToRequest(formData);
    const response: AxiosResponse<ProductResponseAPI> = await api.post(
        "/api/products", 
        requestPayload
    );
    return response.data;
}

export async function deleteProductAPI(id: number): Promise<void> {
    await api.delete(`/api/products/${id}`);
}
// @/services/productsService
// ...
export const updateProductAPI = async (formData: ProductFormState): Promise<ProductResponseAPI> => {
    // 1. Validar ID (Obrigatório para atualização)
    if (!formData.id) throw new Error("ID do produto é obrigatório para atualização.");

    // 2. Mapear o formulário para o formato de requisição do backend
    const requestPayload = mapFormToRequest(formData);

    // 3. Obter o ID do produto (que será o ID de número da API, se o mapeamento estiver correto)
    // Usamos o ID do formulário (que é String) e confiamos no servidor para rotear.
    const productId = formData.id; 

    // 4. Usar a instância configurada do Axios (api)
    const response: AxiosResponse<ProductResponseAPI> = await api.put(
        `/api/products/${productId}`, // URL construída corretamente com a baseURL do Axios
        requestPayload // Payload mapeado, com Number|null e String|null
    );
    
    // O Axios lida com o status !response.ok internamente (lançando um erro)
    return response.data;
};