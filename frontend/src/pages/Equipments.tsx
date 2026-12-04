// src/pages/Equipments.tsx
import React, { useState, useEffect } from "react";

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
import { Package, Trash, Eye, Edit } from "lucide-react";

import AddEquipmentDialog from "@/components/AddEquipamentDialog";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import ViewEquipmentDialog from "@/components/ViewEquipmentDialog";

import {
  getEquipments,
  deleteEquipment,
  createEquipment,
  updateEquipment,
} from "@/services/equipmentService";
import type { EquipmentResponse } from "@/types/equipment";
import type { FormState } from "@/schemas/equipamentsSchema"; // OK: Tipo base do formulário


type EquipmentWithId = FormState & { id?: string }; // Garante que o ID é tratado como string opcional no componente

/* =======================
   FORM INICIAL
======================= */
// O tipo agora está consistente com 'EquipmentWithId'
const INITIAL_FORM: EquipmentWithId = {
  id: undefined,
  name: "",
  type: "Drone",
  status: "Disponível",
  width: "",
  height: "",
  weight: "",
  speed: "",
  cargoCapacity: "",
  brand: "",
  observations: "",
  totalBatteryCapacity: "",
  batteryConsumptionPerMinute: "",
  totalFuelCapacity: "",
  fuelConsumptionPerHour: "",
};

/* =======================
   COMPONENTE
======================= */
export default function Equipments() {
  const [equipments, setEquipments] = useState<EquipmentWithId[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState<EquipmentWithId>(INITIAL_FORM);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [equipmentToDelete, setEquipmentToDelete] =
    useState<EquipmentWithId | null>(null);

  const [viewOpen, setViewOpen] = useState(false);
  const [equipmentToView, setEquipmentToView] =
    useState<EquipmentWithId | null>(null);

  /* =======================
     FUNÇÕES
  ======================= */
  const resetForm = () => setForm(INITIAL_FORM);

  const loadEquipments = async () => {
    const data: EquipmentResponse[] = await getEquipments();

    const formatted: EquipmentWithId[] = data.map((eq) => ({
      id: eq.id.toString(),
      name: eq.name,
      // Mapeamento de ENUMs da API (maiúsculas) para o Front-end (título/português)
      type: eq.type === "DRONE" ? "Drone" : "Embarcação",
      status: eq.status === "DISPONIVEL" ? "Disponível" : "Indisponível",
      // Conversão de todos os campos numéricos/opcionais para string (como o formulário espera)
      width: String(eq.width ?? ""),
      height: String(eq.height ?? ""),
      weight: String(eq.weight ?? ""),
      speed: String(eq.speed ?? ""),
      cargoCapacity: String(eq.cargoCapacity ?? ""),
      brand: eq.brand ?? "",
      observations: eq.observations ?? "",
      totalBatteryCapacity: String(eq.totalBatteryCapacity ?? ""),
      batteryConsumptionPerMinute: String(
        eq.batteryConsumptionPerMinute ?? ""
      ),
      totalFuelCapacity: String(eq.totalFuelCapacity ?? ""),
      fuelConsumptionPerHour: String(eq.fuelConsumptionPerHour ?? ""),
    }));

    setEquipments(formatted);
  };

  useEffect(() => {
    loadEquipments();
  }, []);

  /* =======================
     CRIAR / EDITAR
  ======================= */
  const saveEquipment = async (data: EquipmentWithId) => {
    try {
      let savedEquipment: EquipmentWithId;

      if (data.id) {
        // ✅ EDITAR (PUT)
        // É crucial que o 'data' aqui contenha todos os campos que o Zod espera
        // para a API, mas o tipo 'EquipmentWithId' já garante isso.
        const response = await updateEquipment(data.id, data);
        savedEquipment = {
          ...data,
          id: response.id.toString(),
        };

        setEquipments((prev) =>
          prev.map((eq) =>
            eq.id === savedEquipment.id ? savedEquipment : eq
          )
        );
      } else {
        // ✅ CRIAR (POST)
        const response = await createEquipment(data);
        savedEquipment = {
          ...data,
          id: response.id.toString(),
        };

        setEquipments((prev) => [savedEquipment, ...prev]);
      }

      resetForm();
      setIsDialogOpen(false);
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar equipamento.");
    }
  };

  const removeEquipment = async () => {
    if (!equipmentToDelete?.id) return;

    try {
      await deleteEquipment(equipmentToDelete.id);
      setEquipments((prev) =>
        prev.filter((eq) => eq.id !== equipmentToDelete.id)
      );
      setDeleteDialogOpen(false);
      setEquipmentToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Não foi possível deletar o equipamento.");
    }
  };

  /* =======================
     RENDER
  ======================= */
  return (
    <div className="w-full p-6 py-8 space-y-6 overflow-x-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gerenciamento de Equipamentos</h1>
          <p className="text-sm text-muted-foreground">
            Cadastre e visualize seus equipamentos.
          </p>
        </div>

        <Button onClick={() => setIsDialogOpen(true)}>+ Adicionar</Button>
      </div>

      {/* MODAIS */}
      <AddEquipmentDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        form={form}
        setForm={setForm}
        addEquipment={saveEquipment}
        resetForm={resetForm}
        error=""
      />

      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        setOpen={setDeleteDialogOpen}
        onConfirm={removeEquipment}
      />

      <ViewEquipmentDialog
        open={viewOpen}
        setOpen={setViewOpen}
        equipment={equipmentToView}
      />

      <Separator />

      {/* LISTAGEM */}
      {equipments.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 border-2 border-dashed">
          <Package className="w-10 h-10 text-muted-foreground" />
          <p className="text-sm text-muted-foreground mt-2">
            Nenhum equipamento cadastrado ainda.
          </p>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Equipamentos ({equipments.length})</CardTitle>
          </CardHeader>

          <CardContent>
            <ScrollArea className="max-h-[60vh]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {equipments.map((eq) => (
                    <TableRow key={eq.id}>
                      <TableCell>{eq.name}</TableCell>
                      <TableCell>{eq.status}</TableCell>
                      <TableCell>{eq.type}</TableCell>

                      <TableCell className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setEquipmentToView(eq);
                            setViewOpen(true);
                          }}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => {
                            setForm(eq); // 👈 mantém ID
                            setIsDialogOpen(true);
                          }}
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          onClick={() => {
                            setEquipmentToDelete(eq);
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