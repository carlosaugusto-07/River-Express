import type { RequestPasswordData } from "@/schemas/auth/requestPasswordSchema";
import api  from "@/api/axios";

const RECOVER_ENDPOINT = "/auth/password/request"; 

export const postRequestPassword = (data: RequestPasswordData) => {
  return api.post(RECOVER_ENDPOINT, data);
};