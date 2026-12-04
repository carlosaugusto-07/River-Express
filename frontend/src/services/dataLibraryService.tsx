import type { PackagingFormState } from "@/schemas/packagingSchema";
import type { EquipmentFormData } from "@/schemas/equipamentsSchema";
import type { ProductFormState } from "@/schemas/productSchema";
import api from "@/api/axios";


export const getEquipments = async () => {
  const { data } = await api.get("/equipments");
  return data;
};

export const getPackagings = async () => {
  const { data } = await api.get("/packagings");
  return data;
};

export const getProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};

// ================== POST ==================

export const createEquipment = async (payload: EquipmentFormData) => {
  const { data } = await api.post("/equipments", payload);
  return data;
};

export const createPackaging = async (payload: PackagingFormState) => {
  const { data } = await api.post("/packagings", payload);
  return data;
};

export const createProduct = async (payload: ProductFormState) => {
  const { data } = await api.post("/products", payload);
  return data;
};
