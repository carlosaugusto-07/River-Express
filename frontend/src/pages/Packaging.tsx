// components/Packaging.tsx

import React, { useState } from "react";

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
import { Trash, ShoppingBag } from "lucide-react";

// Importando o diálogo de embalagens renomeado
import AddPackagingDialog from "@/components/AddPackagingDialog"; 
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";

// IMPORTANDO OS NOVOS TIPOS DE EMBALAGEM
import type { PackagingFormState } from "@/schemas/packagingSchema"; 

// INTERFACE ATUALIZADA PARA A LISTA DE EMBALAGENS (Minimalista)
export interface PackagingItem {
  id: string;
  name: string;
  capacity: string;
  width: string;
  height: string;
  shelfLife: string;
}

// ESTADO INICIAL DO FORMULÁRIO (Usando o novo schema)
const INITIAL_PACKAGING_FORM: PackagingFormState = {
  name: "",
  capacity: "",
  width: "",
  height: "",
  depth: "", // Campo opcional
  shelfLife: "",
  description: "", // Campo opcional
};

export default function Packaging() {
  const [packagingItems, setPackagingItems] = useState<PackagingItem[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // USANDO O NOVO TIPO DE ESTADO DO FORMULÁRIO
  const [form, setForm] = useState<PackagingFormState>(INITIAL_PACKAGING_FORM);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<PackagingItem | null>(null);

  const resetForm = () => {
    setForm(INITIAL_PACKAGING_FORM);
  };

  // FUNÇÃO ATUALIZADA PARA O NOVO SCHEMA
  const addPackagingItem = (data: PackagingFormState) => {
    const newItem: PackagingItem = {
      id: Date.now().toString(),
      name: data.name,
      capacity: data.capacity,
      width: data.width,
      height: data.height,
      shelfLife: data.shelfLife,
    };

    setPackagingItems((prev) => [newItem, ...prev]);

    setForm(INITIAL_PACKAGING_FORM);
    setIsDialogOpen(false);
  };

  const removePackagingItem = () => {
    if (!itemToDelete) return;

    setPackagingItems((prev) =>
      prev.filter((p) => p.id !== itemToDelete.id)
    );
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  return (
    <div className="w-full p-6 py-8 space-y-6 overflow-x-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gerenciamento de Embalagens</h1>
          <p className="text-sm text-muted-foreground">
            Cadastre e visualize seus itens de embalagem.
          </p>
        </div>

        <Button onClick={() => setIsDialogOpen(true)} className="text-sm font-semibold">+ Adicionar</Button>
      </div>

      <AddPackagingDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        form={form}
        setForm={setForm}
        addPackagingItem={addPackagingItem} 
        resetForm={resetForm} 
      />

      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        setOpen={setDeleteDialogOpen}
        onConfirm={removePackagingItem}
      />

      <Separator />

      {packagingItems.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 border-2 border-dashed">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          <p className="text-sm text-muted-foreground mt-2">
            Nenhuma embalagem cadastrada ainda.
          </p>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Embalagens ({packagingItems.length})</CardTitle>
          </CardHeader>

          <CardContent>
            <ScrollArea className="max-h-[60vh]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Capacidade</TableHead>
                    <TableHead>Largura x Altura</TableHead>
                    <TableHead>Validade</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {packagingItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.capacity}</TableCell>
                      <TableCell>{`${item.width} x ${item.height}`}</TableCell>
                      <TableCell>{item.shelfLife}</TableCell>
                      
                      <TableCell className="text-right">
                        <button
                          className="text-red-600"
                          onClick={() => {
                            setItemToDelete(item);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash size={17} />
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