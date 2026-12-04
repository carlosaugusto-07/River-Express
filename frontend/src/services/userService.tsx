// src/services/userService.ts

import { getCookie } from "@/utils/cookieUtils";

// ⭐️ TIPO DE PERFIL DE USUÁRIO
export type UserProfileData = {
  id?: number; 
  name: string;
  email: string;
  role: string; 
  phone: string; 
  department: string; 
  memberSince: string; 
};

export const getLocalUserProfile = (): UserProfileData => {
  // getCookie retorna string | undefined
  const name = getCookie("userName");
  const email = getCookie("userEmail");
  const role = getCookie("userRole"); 
  
  // Opcionais (se não salvos no cookie, serão string vazia)
  const phone = getCookie("userPhone") || "";
  const department = getCookie("userDepartment") || "";
  const memberSince = getCookie("userMemberSince") || "";

  // ⭐️ LÓGICA DE FALLBACK: se os dados cruciais não existirem, é VISITANTE
  if (!name || !email || !role) {
    return {
      id: 0,
      name: "Usuário Padrão",
      email: "visitante@empresa.com",
      role: "VISITANTE", 
      phone: "",
      department: "",
      memberSince: "",
    };
  }

  // RETORNO DE PERFIL AUTENTICADO
  return {
    name: name!, // O '!' garante ao TS que o valor existe (devido ao if acima)
    email: email!,
    role: role!, 
    phone: phone, 
    department: department,
    memberSince: memberSince,
  };
};