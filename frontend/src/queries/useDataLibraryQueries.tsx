import { useQuery } from "@tanstack/react-query";
import {
  getEquipments,
  getPackagings,
  getProducts,
} from "@/services/dataLibraryService";

export const useEquipmentsQuery = (enabled: boolean) =>
  useQuery({
    queryKey: ["equipments"],
    queryFn: getEquipments,
    enabled,
    staleTime: 1000 * 60 * 5, // 5 min
  });

export const usePackagingsQuery = (enabled: boolean) =>
  useQuery({
    queryKey: ["packagings"],
    queryFn: getPackagings,
    enabled,
    staleTime: 1000 * 60 * 5,
  });

export const useProductsQuery = (enabled: boolean) =>
  useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    enabled,
    staleTime: 1000 * 60 * 5,
  });
