import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { EquipmentFormData } from "@/schemas/equipamentsSchema";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  equipment: EquipmentFormData | null;
}

export default function ViewEquipmentDialog({
  open,
  setOpen,
  equipment,
}: Props) {
  if (!equipment) return null;

  const Item = ({ label, value }: { label: string; value?: string }) => (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-medium">{value || "-"}</span>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalhes do Equipamento</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <Item label="Nome" value={equipment.name} />
          <Item label="Marca" value={equipment.brand} />
          <Item label="Tipo" value={equipment.type} />
          <Item label="Status" value={equipment.status} />
          <Item label="Velocidade" value={equipment.speed} />
          <Item label="Capacidade de Carga" value={equipment.cargoCapacity} />
          <Item label="Peso" value={equipment.weight} />
          <Item label="Observações" value={equipment.observations} />
        </div>

        <div className="flex justify-end mt-6">
          <Badge
            variant="secondary"
            className="cursor-pointer"
            onClick={() => setOpen(false)}
          >
            Fechar
          </Badge>
        </div>
      </DialogContent>
    </Dialog>
  );
}
