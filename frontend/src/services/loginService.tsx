// src/services/loginService.ts

import api from "../api/axios";
import type { LoginData } from "@/schemas/auth/loginSchema";
import type { LoginResponse } from "@/utils/cookieUtils"; // Importe o tipo correto

export async function postLogin(payload: LoginData): Promise<LoginResponse> {
  console.log("Enviando login para:", "/api/auth/signin", payload);
  
  // ⭐️ CORREÇÃO CRUCIAL: Usar /api/auth/signin
  const response = await api.post("/api/auth/signin", payload);
  
  return response.data; // Retorna APENAS o payload do backend
}