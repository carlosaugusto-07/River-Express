import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { useEffect, useState } from "react";

import { fetchProducts } from "@/services/productsService";
import type { ProductResponse } from "@/types/products";

/* =======================
   TYPES
======================= */

interface AddOrderDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  addOrder: (data: {
    productId: number;
    observations: string;
  }) => Promise<void>;
}

/* =======================
   COMPONENT
======================= */

export default function AddOrderDialog({
  open,
  setOpen,
  addOrder,
}: AddOrderDialogProps) {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [productId, setProductId] = useState<number | null>(null);
  const [observations, setObservations] = useState("");

  /* =======================
     LOAD PRODUCTS
  ======================= */

  useEffect(() => {
    if (!open) return;

    async function loadProducts() {
      try {
        const data = await fetchProducts();

        // ✅ Filtra apenas produtos disponíveis
        const availableProducts = data.filter(
          (product) => product.status !== "INDISPONIVEL"
        );

        setProducts(availableProducts);
      } catch (error) {
        console.error("Erro ao carregar produtos", error);
      }
    }

    loadProducts();
  }, [open]);

  /* =======================
     SUBMIT
  ======================= */

  const handleSubmit = async () => {
    if (!productId) return;

    await addOrder({
      productId,
      observations,
    });

    // reset
    setProductId(null);
    setObservations("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Novo Pedido</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* PRODUCT SELECT */}
          <Select
            value={productId?.toString()}
            onValueChange={(value) => setProductId(Number(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione um produto" />
            </SelectTrigger>

            <SelectContent>
              {products.map((product) => (
                <SelectItem
                  key={product.id}
                  value={product.id.toString()}
                >
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* OBSERVATIONS */}
          <Textarea
            placeholder="Observações do pedido"
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
          />

          <Button
            onClick={handleSubmit}
            className="w-full"
            disabled={!productId}
          >
            Criar Pedido
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
