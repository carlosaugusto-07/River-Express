// pages/AccountPageTest.tsx

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { 
    IconUserCircle, 
    IconPencil, 
    IconMail, 
    IconCalendar, 
    IconBuilding, 
    IconLock, 
    IconShield // Adicionado para o Badge de Admin
} from "@tabler/icons-react"; 
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge"; // Necessário para o Badge

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"; 
import { Input } from "@/components/ui/input"; 

// ⭐️ IMPORTAÇÃO DO SERVIÇO DE USUÁRIO
import { getLocalUserProfile, type UserProfileData } from "@/services/userService";

const INPUT_CLASS = "!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8";
const FIELD_LABEL_CLASS = "text-[11px] font-regular";
const BUTTON_CLASS = "bg-black text-white font-semibold h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60";
const BUTTON_OUTLINE_CLASS = "h-7 text-[11px] border border-gray-300 rounded-md transition-all duration-200 hover:bg-gray-100";

// Estrutura de dados padrão (fallback)
const EMPTY_USER: UserProfileData = {
    id: 0,
    name: "Carregando...",
    email: "",
    role: "Desconhecido", 
    phone: "",
    department: "",
    memberSince: "",
}


export default function AccountPageTest() {
  const [isEditing, setIsEditing] = useState(false);
  // Inicializa com EMPTY_USER enquanto carrega
  const [formData, setFormData] = useState<UserProfileData>(EMPTY_USER);
  const [isLoading, setIsLoading] = useState(true);

  // HOOK useEffect para carregar o perfil ao montar o componente
  useEffect(() => {
    try {
      const userProfile = getLocalUserProfile();
      // Adiciona valores padrão para evitar 'undefined' se o cookie não existir (embora o fallback devesse pegar)
      setFormData({
        ...userProfile,
        department: userProfile.department || 'Não definido',
        phone: userProfile.phone || 'Não definido',
        memberSince: userProfile.memberSince || 'Não definido',
      });
    } catch (error) {
      console.error("Erro ao carregar perfil do cookie:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    console.log("Dados salvos (simulação):", formData);
    setIsEditing(false);
  };
  
  if (isLoading) {
    return <div className="p-6 text-sm text-gray-500">Carregando dados do perfil...</div>
  }

  // Variável para facilitar verificações de acesso
  const isAdmin = formData.role === 'ADMIN' || formData.role === 'Administrador';


  return (
    <div className="w-full p-6 py-8 space-y-6 max-w-5xl mx-auto">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <IconUserCircle size={32} className="text-gray-700" />
          <div>
            <h1 className="text-2xl font-semibold">Minha Conta</h1>
            <p className="text-sm text-muted-foreground">
              Gerencie suas informações de perfil e acesso.
            </p>
          </div>
        </div>
        
        <Button 
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            variant={isEditing ? "default" : "secondary"}
            className={`flex items-center gap-1 ${isEditing ? BUTTON_CLASS : BUTTON_OUTLINE_CLASS}`}
        >
            {isEditing ? "Salvar Alterações" : "Editar Perfil"}
            <IconPencil size={12} /> 
        </Button>
      </div>
      
      <Separator />

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Detalhes do Usuário
          </CardTitle>
          <CardDescription className="text-xs text-gray-600">
            Visualize e edite suas informações pessoais e de contato.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* AVATAR/VISUAL */}
            <div className="w-full md:w-1/4 flex flex-col items-center space-y-3 pt-4 border-b pb-6 md:border-b-0 md:pb-0">
                <Avatar className="h-20 w-20 rounded-lg"> 
                    <AvatarImage src={`https://api.dicebear.com/9.x/initials/svg?seed=${formData.email}`} alt={formData.name} />
                    <AvatarFallback className="text-lg rounded-lg">{formData.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                
                {/* ⭐️ EXIBIÇÃO DO CARGO ABAIXO DO NOME */}
                <Badge 
                  variant={isAdmin ? 'default' : 'secondary'}
                  className="mt-1 text-xs font-semibold"
                >
                    {isAdmin && <IconShield size={12} className="mr-1" />}
                  {formData.role}
                </Badge>
                
                <p className="text-center text-[10px] text-gray-500">
                    Clique em "Editar Perfil" para alterar dados.
                </p>
            </div>

            {/* FORMULÁRIO DE DADOS */}
            <div className="w-full md:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3"> 
                
                {/* Nome */}
                <Field className="gap-1"> 
                    <FieldLabel className={FIELD_LABEL_CLASS}>Nome Completo</FieldLabel>
                    <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={handleInputChange} 
                        disabled={!isEditing} 
                        className={INPUT_CLASS}
                    />
                </Field>

                {/* Email (Geralmente não editável) */}
                <Field className="gap-1">
                    <FieldLabel className={FIELD_LABEL_CLASS}>Email</FieldLabel>
                    <div className="relative">
                        <Input 
                            id="email" 
                            value={formData.email} 
                            onChange={handleInputChange} 
                            disabled={true}
                            className={`${INPUT_CLASS} pl-8 bg-gray-50 text-gray-500`} 
                        />
                        <IconMail size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    </div>
                </Field>

                {/* Telefone */}
                <Field className="gap-1">
                    <FieldLabel className={FIELD_LABEL_CLASS}>Telefone</FieldLabel>
                    <Input 
                        id="phone" 
                        value={formData.phone} 
                        onChange={handleInputChange} 
                        disabled={!isEditing} 
                        className={INPUT_CLASS}
                    />
                </Field>
                
                {/* Departamento */}
                <Field className="gap-1">
                    <FieldLabel className={FIELD_LABEL_CLASS}>Departamento</FieldLabel>
                    <div className="relative">
                        <Input 
                            id="department" 
                            value={formData.department} 
                            onChange={handleInputChange} 
                            disabled={!isEditing} 
                            className={`${INPUT_CLASS} pl-8`}
                        />
                        <IconBuilding size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    </div>
                </Field>

                {/* ⭐️ CARGO/FUNÇÃO */}
                <Field className="gap-1">
                    <FieldLabel className={FIELD_LABEL_CLASS}>Cargo (Acesso)</FieldLabel>
                    <Input 
                        id="role" 
                        value={formData.role} 
                        disabled={true} 
                        className={`${INPUT_CLASS} font-medium bg-gray-50 text-gray-600`}
                    />
                </Field>

                {/* Membro Desde */}
                <Field className="gap-1">
                    <FieldLabel className={FIELD_LABEL_CLASS}>Membro Desde</FieldLabel>
                    <div className="relative">
                        <Input 
                            value={formData.memberSince} 
                            disabled 
                            className={`${INPUT_CLASS} pl-8 bg-gray-50 text-gray-500`}
                        />
                        <IconCalendar size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    </div>
                </Field>

            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end border-t pt-3 pb-3"> 
             {/* O botão Salvar aparece apenas se estiver editando */}
            {isEditing && (
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setIsEditing(false)} className={BUTTON_OUTLINE_CLASS}>
                        Cancelar
                    </Button>
                    <Button onClick={handleSave} className={BUTTON_CLASS}>
                        Salvar e Aplicar
                    </Button>
                </div>
            )}
            {!isEditing && (
                <p className="text-[10px] text-muted-foreground">Última atualização: Hoje</p>
            )}
        </CardFooter>
      </Card>
      
      {/* SEÇÃO DE CREDENCIAIS DE ACESSO */}
      <Card>
        <CardHeader className="p-4 pb-0"> 
            <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                <IconLock size={16} /> Credenciais de Acesso
            </CardTitle>
            <CardDescription className="text-xs text-gray-600">
                Ações relacionadas à segurança da sua conta e login.
            </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-3">
            {/* ⭐️ Exemplo de verificação de permissão no Front-end */}
            {isAdmin && (
                <div className="bg-yellow-50 border border-yellow-200 p-2 rounded-md text-xs text-yellow-800 flex items-center gap-2">
                    <IconShield size={14} />
                    Você tem permissão total (Administrador).
                </div>
            )}
            
            <div className="flex flex-wrap gap-3">
                <Button variant="secondary" className={BUTTON_OUTLINE_CLASS}>Redefinir Senha</Button>
                <Button variant="secondary" disabled className={BUTTON_OUTLINE_CLASS}>Configurar 2FA</Button>
            </div>
        </CardContent>
      </Card>

    </div>
  );
}