import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import type { LoginData } from "@/schemas/auth/loginSchema";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/auth/loginSchema";

import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

import { saveCookies, type LoginResponse } from "@/utils/cookieUtils";
import { postLogin } from "@/services/loginService";

const FormLogin = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: postLogin,

    onSuccess: async (res: LoginResponse) => {
      // ⭐️ CORREÇÃO APLICADA: Como postLogin já retorna response.data,
      // 'res' já é o payload de login (LoginResponse).
      const loginPayload = res; 

      const saved = await saveCookies(loginPayload);

      if (saved) {
        toast.success("Login realizado com sucesso!", {
          duration: 2500,
        });

        // Redireciona para a aplicação após o login
        setTimeout(() => navigate("/app/"), 1200); 
      }
    },

    onError: (err: unknown) => {
      const error = err as AxiosError<any>;
      
      // Trata a mensagem de erro que vem do backend (geralmente AuthEntryPointJwt)
      const errorMessage =
        error?.response?.data?.message || "Erro ao fazer login! Verifique as credenciais.";

      toast.error(errorMessage, {
        duration: 3000,
      });
    },
  });

  const onSubmit = (data: LoginData) => mutation.mutate(data);
  const isLoading = mutation.isPending || isSubmitting;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3 w-full md:max-w-sm max-w-xs mx-auto p-6 h-110 flex flex-col justify-center border border-gray-200 rounded-xl shadow-sm bg-white"
      >
        <FieldGroup>
          <FieldSet className="w-full flex flex-col items-center mb-3">
            <FieldLegend className="flex flex-col gap-2 justify-center items-center text-center font-semibold text-black">
              <img src="/logo.png" className="w-6 h-6" alt="" />
              Login
            </FieldLegend>
            <FieldDescription className="text-gray-600 text-xs">
              Entre na sua conta
            </FieldDescription>
          </FieldSet>

          <FieldGroup className="space-y-3">
            <Field className="gap-2">
              <FieldLabel className="text-[11px] font-regular">Email</FieldLabel>
              <Input
                aria-invalid={!!errors.email}
                placeholder="Digite seu email..."
                {...register("email")}
                className="!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8"
              />
            </Field>

            <Field className="gap-2">
              <FieldLabel className="text-[11px] font-regular">Senha</FieldLabel>
              <Input
                type="password"
                aria-invalid={!!errors.password}
                placeholder="Digite sua senha..."
                {...register("password")}
                className="!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8"
              />
            </Field>
          </FieldGroup>
        </FieldGroup>

        <FieldGroup className="gap-3">
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-black text-white font-semibold w-full h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60"
          >
            {isLoading ? "Entrando..." : "Entrar"}
          </Button>

          <Link
            to="/forgot-password"
            className="hover:underline text-[10px] text-gray-600 hover:text-black transition-colors duration-200 text-center block text-left"
          >
            Esqueceu a senha?
          </Link>
        </FieldGroup>
      </form>
    </>
  );
};

export default FormLogin;