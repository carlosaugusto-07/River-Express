import api from "@/api/axios";

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

export const postResetPassword = async (data: ResetPasswordPayload) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};
