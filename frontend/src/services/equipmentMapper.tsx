import type { FormState } from "@/schemas/equipamentsSchema";
import type { EquipmentResponse } from "@/types/equipment";

/**
 * Mapeia EquipmentResponse do backend para EquipmentFormData do frontend
 */
export const mapApiToForm = (
  equipment: EquipmentResponse
): FormState => {
  return {
    name: equipment.name || "",

    type: equipment.type === "DRONE" ? "Drone" : "Embarcação",

    status:
      equipment.status === "DISPONIVEL"
        ? "Disponível"
        : "Indisponível",

    width: equipment.width?.toString() || "",
    height: equipment.height?.toString() || "",
    weight: equipment.weight?.toString() || "",
    speed: equipment.speed?.toString() || "",
    cargoCapacity: equipment.cargoCapacity?.toString() || "",

    brand: equipment.brand || "",
    observations: equipment.observations || "",

    /* ===== DRONE ===== */
    totalBatteryCapacity:
      equipment.totalBatteryCapacity?.toString() || "",
    batteryConsumptionPerMinute:
      equipment.batteryConsumptionPerMinute?.toString() || "",

    /* ===== EMBARCAÇÃO ===== */
    totalFuelCapacity:
      equipment.totalFuelCapacity?.toString() || "",
    fuelConsumptionPerHour:
      equipment.fuelConsumptionPerHour?.toString() || "",
  };
};
