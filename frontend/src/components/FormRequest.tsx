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

import type { RequestPasswordData } from "@/schemas/auth/requestPasswordSchema";
import { requestPasswordSchema } from "@/schemas/auth/requestPasswordSchema";

import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner"; // <<<<<<<<<<<<<<<<<<<<<< AQUI

import { postRequestPassword } from "@/services/requestPasswordService";

const FormRequestPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RequestPasswordData>({
    resolver: zodResolver(requestPasswordSchema),
  });

  const mutation = useMutation({
    mutationFn: postRequestPassword,

    onSuccess: () => {
      toast.success("Link de recuperação enviado! Verifique sua caixa de entrada.", {
        duration: 5000,
      });

      setTimeout(() => navigate("/login"), 3000);
    },

    onError: (err: unknown) => {
      const error = err as AxiosError<any>;
      const errorMessage =
        error?.response?.data?.message ||
        "Erro ao solicitar recuperação de senha! Tente novamente.";

      toast.error(errorMessage, {
        duration: 3500,
      });
    },
  });

  const onSubmit = (data: RequestPasswordData) => mutation.mutate(data);
  const isLoading = mutation.isPending || isSubmitting;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3 w-full md:max-w-sm max-w-xs mx-auto p-9 h-110 flex flex-col justify-center border border-gray-200 rounded-xl shadow-sm bg-white"
      >
        <FieldGroup>
          <FieldSet className="w-full flex flex-col items-center mb-3">
            <FieldLegend className="text-center font-semibold text-black flex flex-col justify-center items-center gap-2">
              <img src="/logo.png" className="w-6 h-6" alt="" />
              Redefinição
            </FieldLegend>
            <FieldDescription className="text-gray-600 text-xs">
              Recupere sua senha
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
          </FieldGroup>
        </FieldGroup>

        <FieldGroup className="gap-3">
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-black text-white font-semibold w-full h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60"
          >
            {isLoading ? "Enviando..." : "Recuperar"}
          </Button>

          <Link
            to="/login"
            className="hover:underline text-[10px] text-gray-600 hover:text-black transition-colors duration-200 text-center block text-left"
          >
            Voltar ao login
          </Link>
        </FieldGroup>
      </form>
    </>
  );
};

export default FormRequestPassword;
