import React, { useState, useEffect, useCallback } from "react";

// Importa funções e tipos de API
import {
    fetchProducts,
    createProductAPI,
    deleteProductAPI,
    updateProductAPI,
    type ProductResponseAPI,
} from "@/services/productsService";

// Componentes da UI
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";

// Ícones
import { Trash, ShoppingBag, Pencil } from "lucide-react";

// DIÁLOGOS E SCHEMAS
import AddProductDialog from "@/components/AddProductDialog";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";

import type { ProductFormState } from "@/schemas/productSchema";

// INTERFACE: Usando a tipagem da resposta da API
export interface Product extends ProductResponseAPI {}

// Initial State (Compatível com ProductFormState)
const INITIAL_FORM: ProductFormState = {
    id: undefined, // undefined para criação
    name: "",
    status: "EM_USO",
    material: "PAPEL",
    capacity: undefined,
    width: undefined,
    height: undefined,
    shelfLife: undefined,
    brand: "",
    model: undefined,
    description: undefined,
};

// =========================================================
// FUNÇÃO AUXILIAR DE MAPEAMENTO (API -> FORMULÁRIO)
// Usada para converter number|null ou string|null (API) para 
// string|undefined (Formulário, que usa Zod/RHF)
// =========================================================
const mapOptionalValueToString = (
    value: number | string | null | undefined
): string | undefined => {
    // Se o valor for null, undefined, ou string vazia, retorna undefined (opcional)
    if (value === null || value === undefined || String(value) === "") {
        return undefined;
    }
    // Caso contrário, retorna a string do valor para preencher o campo input
    return String(value);
};


export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [form, setForm] = useState<ProductFormState>(INITIAL_FORM);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);

    const resetForm = () => {
        setForm(INITIAL_FORM);
    };

    // =========================================================
    // READ (Carregar dados)
    // =========================================================
    const loadProducts = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchProducts();
            setProducts(data);
        } catch (err) {
            console.error("Erro ao carregar produtos:", err);
            setError("Falha ao carregar produtos. Verifique se o servidor está ativo.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    // =========================================================
    // LÓGICA DE EDIÇÃO: Pré-preencher o formulário
    // (USANDO A FUNÇÃO CORRIGIDA)
    // =========================================================
    const openEditDialog = (product: Product) => {
        // Mapeia o Product (response API) para o ProductFormState (formulário)
        setForm({
            // ⭐️ ID: Mapeia o ID de number (API) para string (Formulário/Zod)
            id: String(product.id),
            
            name: product.name,
            status: product.status,
            material: product.material,

            // Aplicamos o helper para campos numéricos e de texto opcionais
            capacity: mapOptionalValueToString(product.capacity),
            width: mapOptionalValueToString(product.width),
            height: mapOptionalValueToString(product.height),
            shelfLife: mapOptionalValueToString(product.shelfLife),

            brand: product.brand,
            model: mapOptionalValueToString(product.model),
            description: mapOptionalValueToString(product.description),
        } as ProductFormState);

        setIsDialogOpen(true);
    };

    const openCreateDialog = () => {
        resetForm();
        setIsDialogOpen(true);
    };
    
    // =========================================================
    // CREATE/UPDATE (Função Unificada)
    // =========================================================
    const handleSubmitProduct = async (data: ProductFormState) => {
        setError(null);

        const isEditing = !!data.id; 
        
        try {
            let updatedOrNewProduct: Product;

            if (isEditing) {
                // Lógica de EDIÇÃO
                updatedOrNewProduct = await updateProductAPI(data);

                // Atualiza a lista de produtos (encontra e substitui)
                setProducts((prev) => 
                    prev.map((p) => (p.id === updatedOrNewProduct.id ? updatedOrNewProduct : p))
                );

            } else {
                // Lógica de CRIAÇÃO
                updatedOrNewProduct = await createProductAPI(data);
                
                // Adiciona à lista
                setProducts((prev) => [updatedOrNewProduct, ...prev]);
            }

            // Fecha e reseta após sucesso
            resetForm();
            setIsDialogOpen(false);
            
        } catch (err) {
            console.error(`Erro ao ${isEditing ? 'atualizar' : 'criar'} produto:`, err);
            setError(`Falha ao ${isEditing ? 'atualizar' : 'criar'} o produto no servidor.`);
            throw err; // Propaga para o Dialog lidar com o estado de erro/carregamento
        }
    };

    // =========================================================
    // DELETE (Remover)
    // =========================================================
    const removeProduct = async () => {
        if (!productToDelete) return;

        setError(null);
        try {
            await deleteProductAPI(productToDelete.id);

            setProducts((prev) =>
                prev.filter((p) => p.id !== productToDelete.id)
            );

            setDeleteDialogOpen(false);
            setProductToDelete(null);
        } catch (err) {
            console.error("Erro ao excluir produto:", err);
            setError("Falha ao excluir o produto. Pode não existir mais.");
            setDeleteDialogOpen(false);
            setProductToDelete(null);
        }
    };


    // =========================================================
    // Renderização
    // =========================================================

    const formatEnum = (value: string): string => {
        return value.replace('_', ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    };

    return (
        <div className="w-full p-6 py-8 space-y-6 overflow-x-hidden">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Gerenciamento de Produtos</h1>
                    <p className="text-sm text-muted-foreground">
                        Cadastre e visualize seus produtos.
                    </p>
                </div>

                <Button onClick={openCreateDialog} className="text-sm font-semibold"> <span>+</span>Adicionar</Button>
            </div>

            <AddProductDialog
                isOpen={isDialogOpen}
                setIsOpen={setIsDialogOpen}
                form={form}
                setForm={setForm}
                addProduct={handleSubmitProduct}
                resetForm={resetForm}
            />

            <ConfirmDeleteDialog
                open={deleteDialogOpen}
                setOpen={setDeleteDialogOpen}
                onConfirm={removeProduct}
            />

            <Separator />

            {/* Mensagens de Estado */}
            {isLoading && <p className="text-center text-blue-500">Carregando produtos...</p>}
            {error && <p className="text-center text-red-500 font-medium">Erro: {error}</p>}

            {/* Lista Vazia ou Tabela */}
            {!isLoading && !error && products.length === 0 ? (
                <Card className="flex flex-col items-center justify-center p-12 border-2 border-dashed">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">
                        Nenhum produto cadastrado ainda.
                    </p>
                    <Button variant="link" onClick={loadProducts} className="mt-2">Tentar Recarregar</Button>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Produtos ({products.length})</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <ScrollArea className="max-h-[60vh]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Material</TableHead>
                                        <TableHead>Marca</TableHead>
                                        <TableHead className="text-center">Ações</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {products.map((p) => (
                                        <TableRow key={p.id}>
                                            <TableCell className="font-medium">{p.name}</TableCell>
                                            <TableCell>{formatEnum(p.status)}</TableCell>
                                            <TableCell>{formatEnum(p.material)}</TableCell>
                                            <TableCell>{p.brand}</TableCell>

                                            <TableCell className="text-center space-x-2">
                                                {/* Botão de Editar */}
                                                <button
                                                    className="text-gray-600 hover:text-black inline-flex items-center"
                                                    onClick={() => openEditDialog(p)}
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                                
                                                {/* Botão de Excluir */}
                                                <button
                                                    className="text-red-600 hover:text-red-800 inline-flex items-center"
                                                    onClick={() => {
                                                        setProductToDelete(p);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                >
                                                    <Trash size={15} />
                                                </button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                    </CardContent>
                </Card>
            )}
        </div>
    );
} 