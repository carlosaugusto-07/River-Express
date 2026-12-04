// pages/DataLibrary.tsx
// Visualização de dados usando TanStack Query + Axios

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  IconDatabase,
  IconDevicesCog,
  IconBoxSeam,
  IconPackage,
} from "@tabler/icons-react";

import { useQuery } from "@tanstack/react-query";

import {
  getEquipments,
  getPackagings,
  getProducts,
} from "@/services/dataLibraryService";

// --------------------------------------------------

type Category = "Equipamentos" | "Embalagens" | "Produtos";

const DataLibrary = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("Equipamentos");

  // ================== QUERIES ==================

  const { data: equipments = [], isLoading: loadingEquipments } = useQuery({
    queryKey: ["equipments"],
    queryFn: getEquipments,
  });

  const { data: packagings = [], isLoading: loadingPackagings } = useQuery({
    queryKey: ["packagings"],
    queryFn: getPackagings,
  });

  const { data: products = [], isLoading: loadingProducts } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const isLoading =
    loadingEquipments || loadingPackagings || loadingProducts;

  // ================== DATA MAP ==================

  const dataMap = {
    Equipamentos: {
      data: equipments,
      columns: ["name", "type", "status"],
      labels: ["Nome", "Tipo", "Status"],
    },
    Embalagens: {
      data: packagings,
      columns: ["name", "capacity", "dimensions"],
      labels: ["Nome", "Capacidade", "Dimensões"],
    },
    Produtos: {
      data: products,
      columns: ["name", "material", "status"],
      labels: ["Nome", "Material", "Status"],
    },
  };

  const { data, columns, labels } = dataMap[selectedCategory];


  return (
    <div className="w-full p-6 space-y-6">
      <div className="flex items-center gap-4">
        <IconDatabase size={28} className="text-gray-700" />
        <div>
          <h1 className="text-2xl font-bold">Biblioteca de Dados</h1>
          <p className="text-sm text-muted-foreground">
            Visualização de Equipamentos, Embalagens e Produtos
          </p>
        </div>
      </div>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>{selectedCategory}</CardTitle>
          <CardDescription className="text-xs">
            Dados cadastrados no sistema
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex gap-2 mb-4">
            <Button
              size="sm"
              variant={selectedCategory === "Equipamentos" ? "default" : "outline"}
              onClick={() => setSelectedCategory("Equipamentos")}
            >
              <IconDevicesCog size={14} />
              Equipamentos
            </Button>

            <Button
              size="sm"
              variant={selectedCategory === "Embalagens" ? "default" : "outline"}
              onClick={() => setSelectedCategory("Embalagens")}
            >
              <IconBoxSeam size={14} />
              Embalagens
            </Button>

            <Button
              size="sm"
              variant={selectedCategory === "Produtos" ? "default" : "outline"}
              onClick={() => setSelectedCategory("Produtos")}
            >
              <IconPackage size={14} />
              Produtos
            </Button>
          </div>

          <ScrollArea className="h-[380px] border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  {labels.map((label) => (
                    <TableHead
                      key={label}
                      className="text-xs font-semibold"
                    >
                      {label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell
                      colSpan={labels.length}
                      className="text-center text-xs text-gray-500 py-6"
                    >
                      Carregando dados...
                    </TableCell>
                  </TableRow>
                )}

                {!isLoading && data.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={labels.length}
                      className="text-center text-xs text-gray-500 py-6"
                    >
                      Nenhum dado encontrado.
                    </TableCell>
                  </TableRow>
                )}

                {!isLoading &&
                  data.map((item: any, idx: number) => (
                    <TableRow key={idx}>
                      {columns.map((col) => (
                        <TableCell key={col} className="text-xs">
                          {item[col] ?? "—"}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataLibrary;
