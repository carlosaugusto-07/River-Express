import axios from "axios";
import { getCookie } from "@/utils/cookieUtils";
import type { EquipmentResponse } from "@/types/equipment";
import type { FormState } from "@/schemas/equipamentsSchema";

const API_URL = "http://localhost:8080/api/equipment";

/* =========================
   MAPPER FRONT → API
========================= */
const mapFormToApiRequest = (formData: FormState) => {
  const commonData = {
    name: formData.name,
    type:
      formData.type.toUpperCase() === "DRONE"
        ? "DRONE"
        : "EMBARCACAO", // ✅ corrigido
    status:
      formData.status === "Disponível"
        ? "DISPONIVEL"
        : "INDISPONIVEL",
    speed: Number(formData.speed) || 0,
    weight: Number(formData.weight) || 0,
    cargoCapacity: Number(formData.cargoCapacity) || 0,
    height: Number(formData.height) || 0,
    width: Number(formData.width) || 0,
    brand: formData.brand,
    observations: formData.observations || "",
  };

  if (formData.type === "Drone") {
    return {
      ...commonData,
      totalBatteryCapacity: Number(formData.totalBatteryCapacity) || 0,
      batteryConsumptionPerMinute:
        Number(formData.batteryConsumptionPerMinute) || 0,
    };
  }

  if (formData.type === "Embarcação") {
    return {
      ...commonData,
      totalFuelCapacity: Number(formData.totalFuelCapacity) || 0,
      fuelConsumptionPerHour:
        Number(formData.fuelConsumptionPerHour) || 0,
    };
  }

  return commonData;
};

/* =========================
   GET
========================= */
export const getEquipments = async (): Promise<EquipmentResponse[]> => {
  const token = getCookie("accessToken");

  const response = await axios.get<EquipmentResponse[]>(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/* =========================
   CREATE (POST)
========================= */
export const createEquipment = async (
  formData: FormState
): Promise<EquipmentResponse> => {
  const token = getCookie("accessToken");
  const apiRequest = mapFormToApiRequest(formData);

  const response = await axios.post<EquipmentResponse>(
    API_URL,
    apiRequest,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

/* =========================
   UPDATE (PUT)  🔥
========================= */
export const updateEquipment = async (
  id: string,
  formData: FormState
): Promise<EquipmentResponse> => {
  const token = getCookie("accessToken");

  const response = await axios.put(
    `${API_URL}/${id}`,
    mapFormToApiRequest(formData),
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

/* =========================
   DELETE
========================= */
export const deleteEquipment = async (
  id: string | number
): Promise<void> => {
  const token = getCookie("accessToken");

  await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
