import React, { useState, useEffect, useCallback } from "react";
import { Package, Filter, AlertTriangle, CheckCircle, Clock } from "lucide-react";

// ⭐️ Importa a função de leitura e o tipo de resposta da API
import {
    fetchProducts,
    type ProductResponseAPI,
} from "@/services/productsService"; // 🚨 Importação do seu arquivo de serviço

// ⭐️ Tipos de Produto (Assumindo que estão acessíveis globalmente ou em um arquivo de tipos)
// Nota: ProductStatus e ProductMaterial devem ser exportados globalmente ou importados de um arquivo de types/enums.
// Aqui, vamos redefinir os tipos para garantir que o componente funcione, baseado no seu service.
type ProductStatus = ProductResponseAPI['status'];
const ProductStatusOptions = ['EM_USO', 'INDISPONIVEL', 'AGUARDANDO'] as const;


// Componentes da UI (Shadcn/UI)
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge"; 
import { Button } from "@/components/ui/button";

// INTERFACE: Alias para o tipo de Produto retornado pela API
export interface Product extends ProductResponseAPI {}

// =========================================================
// FUNÇÕES AUXILIARES DE FORMATAÇÃO
// =========================================================

const formatEnum = (value: string): string => {
    // Converte ENUM_STYLE para Estilo Normal (e.g., EM_USO -> Em Uso)
    return value.replace('_', ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
};

const getStatusVisuals = (status: ProductStatus) => {
    switch (status) {
        case 'EM_USO':
            return { icon: CheckCircle, color: 'bg-green-100 text-green-700', label: 'Em Uso' };
        case 'AGUARDANDO':
            return { icon: Clock, color: 'bg-yellow-100 text-yellow-700', label: 'Aguardando' };
        case 'INDISPONIVEL':
            return { icon: AlertTriangle, color: 'bg-red-100 text-red-700', label: 'Indisponível' };
        default:
            return { icon: Package, color: 'bg-gray-100 text-gray-700', label: formatEnum(status) };
    }
};

// =========================================================
// COMPONENTE ProductsCatalog (Visualização Apenas)
// =========================================================

export default function ProductsCatalog() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedStatus, setSelectedStatus] = useState<ProductStatus | 'ALL'>('ALL'); 

    // READ & FILTRO: Carrega os dados da API
    const loadProducts = useCallback(async (status?: ProductStatus) => {
        setIsLoading(true);
        setError(null);
        try {
            // Chamada à API real
            const data = await fetchProducts(); 
            
            // Filtra localmente com base no status selecionado
            const filteredData = status 
                ? data.filter(p => p.status === status) 
                : data;
            
            setProducts(filteredData);
        } catch (err) {
            console.error("Erro ao carregar produtos:", err);
            // Mensagem de erro simples para o usuário
            setError("Falha ao carregar o catálogo de produtos. Tente recarregar.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        const statusToFetch = selectedStatus === 'ALL' ? undefined : selectedStatus;
        loadProducts(statusToFetch as ProductStatus | undefined);
    }, [loadProducts, selectedStatus]);


    // =========================================================
    // RENDERIZAÇÃO
    // =========================================================

    return (
        <div className="w-full p-6 py-8 space-y-6 overflow-x-hidden">
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Package className="w-6 h-6"/> Catálogo de Produtos
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Confira os detalhes de cada produto disponível.
                    </p>
                </div>
            </div>

            <Separator />

            {/* CONTROLE DE FILTRO */}
            <div className="flex justify-start items-center gap-4"> 
                <div className="flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground hidden sm:block">Filtrar por Status:</span>
                    <Select 
                        value={selectedStatus} 
                        onValueChange={(value) => setSelectedStatus(value as ProductStatus | 'ALL')}
                        disabled={isLoading}
                    >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Todos os Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">Todos os Status</SelectItem>
                            <Separator />
                            {ProductStatusOptions.map((status) => (
                                <SelectItem key={status} value={status}>
                                    {getStatusVisuals(status).label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            <Separator />

            {/* Mensagens de Estado e Conteúdo */}
            {error && <p className="text-center text-red-500 font-medium">Erro: {error}</p>}
            
            {isLoading ? (
                <p className="text-center text-blue-500">Carregando produtos...</p>
            ) : products.length === 0 ? (
                <Card className="flex flex-col items-center justify-center p-12 border-2 border-dashed">
                    <Package className="w-10 h-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">
                        Nenhum produto encontrado para o status: "{selectedStatus === 'ALL' ? 'Todos' : getStatusVisuals(selectedStatus).label}".
                    </p>
                    <Button 
                        variant="link" 
                        onClick={() => loadProducts(selectedStatus === 'ALL' ? undefined : selectedStatus as ProductStatus)} 
                        className="mt-2"
                    >
                        Tentar Recarregar
                    </Button>
                </Card>
            ) : (
                <>
                    <h2 className="text-lg font-semibold text-muted-foreground">
                        {products.length} Produtos em Catálogo
                    </h2>
                    
                    {/* Grid de Produtos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((p) => {
                            const statusVisuals = getStatusVisuals(p.status);
                            return (
                                <Card key={p.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-200">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-xl line-clamp-2">{p.name}</CardTitle>
                                            <Badge className={statusVisuals.color}>
                                                <statusVisuals.icon size={14} className="mr-1"/>
                                                {statusVisuals.label}
                                            </Badge>
                                        </div>
                                        <CardDescription className="pt-2">Marca: {p.brand} | Material: {formatEnum(p.material)}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-1 text-sm text-muted-foreground">
                                        <p className="line-clamp-2 font-medium">{p.description || "Nenhuma descrição fornecida."}</p>
                                        <Separator className="my-2"/>
                                        <p>Capacidade: {p.capacity ? `${p.capacity} L` : 'N/A'}</p>
                                        <p>Dimensões: {p.width && p.height ? `${p.width}x${p.height} cm` : 'N/A'}</p>
                                        <p>Validade: {p.shelfLife ? new Date(p.shelfLife).toLocaleDateString() : 'Não perecível'}</p>
                                        {p.model && <p>Modelo: {p.model}</p>}
                                    </CardContent>
                                    {/* ❌ Ações de Edição/Exclusão foram removidas. */}
                                </Card>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}