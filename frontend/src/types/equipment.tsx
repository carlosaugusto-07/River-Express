export type EquipmentStatus = "DISPONIVEL" | "INDISPONIVEL";

export type EquipmentType = "DRONE" | "EMBARCACACAO";

export interface EquipmentResponse {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  speed: number;
  weight: number;
  cargoCapacity: number;
  height: number;
  width: number;
  brand: string;
  observations: string;

  totalBatteryCapacity?: number;
  batteryConsumptionPerMinute?: number;

  totalFuelCapacity?: number;
  fuelConsumptionPerHour?: number;
}

export type EquipmentForm = Omit<EquipmentResponse, "id">;
