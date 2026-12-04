// src/utils/cookieUtils.ts

import { setCookie, getCookie } from "@/lib/utils"; 

// ⭐️ TIPO DE RESPOSTA DO BACKEND (DEVE INCLUIR name, email E role)
export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  email: string;
  name: string;
  role: string;
};

// ⭐️ FUNÇÃO DE SALVAR COOKIES
export const saveCookies = async (
  loginResponse: LoginResponse
): Promise<boolean> => {
  try {
    // Desestruturando todos os campos necessários, incluindo 'role'
    const { accessToken, refreshToken, name, email, role } = loginResponse;

    // Tokens
    setCookie("accessToken", accessToken, 2); 
    setCookie("refreshToken", refreshToken, 7);
    
    // Dados do Usuário
    setCookie("userName", name, 7);
    setCookie("userEmail", email, 7);
    setCookie("userRole", role, 7); // ⭐️ SALVANDO O CARGO

    return true;
  } catch (error) {
    console.error("Erro ao salvar cookies:", error);
    return false;
  }
};

export { getCookie };