import React, { useMemo } from "react";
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

import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  resetPasswordSchema,
  type resetPasswordData,
} from "@/schemas/auth/resetPasswordSchema";

import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { postResetPassword } from "@/services/resetPasswordService";

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Check, X, Info } from "lucide-react";

function calcPasswordScore(password: string) {
  let score = 0;
  if (!password) return 0;

  const lengthScore = Math.min(40, Math.max(0, (password.length - 4) * 5));
  score += lengthScore;

  
  if (/[a-z]/.test(password)) score += 10;
  if (/[A-Z]/.test(password)) score += 10;
  if (/[0-9]/.test(password)) score += 10;
  if (/[^A-Za-z0-9]/.test(password)) score += 10;

  return Math.min(100, Math.round((score/80) * 100));
}

function strengthLabel(score: number) {
  if (score <= 30) return "Fraca";
  if (score <= 70) return "Média";
  return "Forte";
}

function strengthColor(score: number) {
  if (score <= 30) return "bg-red-500";
  if (score <= 70) return "bg-amber-500";
  return "bg-emerald-500";
}

export default function FormResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<resetPasswordData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const watchedPassword = watch("password", "");
  const score = useMemo(() => calcPasswordScore(watchedPassword), [watchedPassword]);
  const label = strengthLabel(score);
  const colorClass = strengthColor(score);

  const mutation = useMutation({
    mutationFn: postResetPassword,

    onSuccess: () => {
      toast.success("Senha redefinida com sucesso!", { duration: 2500 });
      setTimeout(() => navigate("/login"), 1500);
    },

    onError: (err: unknown) => {
      const error = err as AxiosError<any>;
      const errorMessage = error?.response?.data?.message || "Erro ao redefinir senha!";
      toast.error(errorMessage, { duration: 3000 });
    },
  });

  const onSubmit = (data: resetPasswordData) => {
    if (!token) {
      toast.error("Token inválido ou expirado.");
      return;
    }

    mutation.mutate({
      token,
      password: data.password,
      confirmPassword: data.confirmPassword,
    });
  };

  const isLoading = mutation.isPending || isSubmitting;

  const rules = [
    { id: "length", label: "Pelo menos 8 caracteres", test: (p: string) => p.length >= 8 },
    { id: "lower", label: "Letra minúscula (a-z)", test: (p: string) => /[a-z]/.test(p) },
    { id: "upper", label: "Letra maiúscula (A-Z)", test: (p: string) => /[A-Z]/.test(p) },
    { id: "number", label: "Número (0-9)", test: (p: string) => /[0-9]/.test(p) },
    { id: "special", label: "Caractere especial (ex: @#$%)", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 w-full md:max-w-sm max-w-xs mx-auto p-6 h-110 flex flex-col justify-center border border-gray-200 rounded-xl shadow-sm bg-white"
    >
      <FieldGroup>
        <FieldSet className="w-full flex flex-col items-center mb-3">
          <FieldLegend className="flex flex-col gap-2 justify-center items-center text-center font-semibold text-black">
            <img src="/logo.png" className="w-6 h-6" alt="" />
            Redefinir Senha
          </FieldLegend>
          <FieldDescription className="text-gray-600 text-xs">Insira sua nova senha</FieldDescription>
        </FieldSet>

        <FieldGroup className="space-y-3">
          <Field className="gap-2">
            <div className="flex items-center justify-between">
              <FieldLabel className="text-[11px] font-regular">Nova senha</FieldLabel>

              <Popover>
                <PopoverTrigger asChild>
                  <button type="button" className="text-[11px] flex items-center gap-1 hover:underline">
                    <Info className="w-4 h-4" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-3">
                  <div className="text-xs font-medium mb-2">Requisitos da senha</div>
                  <ul className="space-y-1 text-[12px]">
                    {rules.map((r) => {
                      const ok = r.test(watchedPassword);
                      return (
                        <li key={r.id} className="flex items-center gap-2">
                          {ok ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <X className="w-4 h-4 text-red-500" />
                          )}
                          <span className={cn(ok ? "text-gray-800" : "text-gray-400")}>
                            {r.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </PopoverContent>
              </Popover>
            </div>

            <Input
              type="password"
              aria-invalid={!!errors.password}
              placeholder="Digite a nova senha..."
              {...register("password")}
              className="!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8"
            />

            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <div className="text-[11px]"><span className="font-medium">{label}</span></div>
                <div className="text-[11px]">{score}%</div>
              </div>

              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`${colorClass} h-full rounded-full transition-all duration-200`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>

            {!!errors.password && (
              <p className="text-[10px] text-red-600">{errors.password.message}</p>
            )}
          </Field>

          <Field className="gap-2">
            <FieldLabel className="text-[11px] font-regular">Confirmar senha</FieldLabel>
            <Input
              type="password"
              aria-invalid={!!errors.confirmPassword}
              placeholder="Confirme a nova senha..."
              {...register("confirmPassword")}
              className="!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8"
            />
            {!!errors.confirmPassword && (
              <p className="text-[10px] text-red-600">{errors.confirmPassword.message}</p>
            )}
          </Field>
        </FieldGroup>
      </FieldGroup>

      <FieldGroup className="gap-3">
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-black text-white font-semibold w-full h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60"
        >
          {isLoading ? "Salvando..." : "Redefinir Senha"}
        </Button>
        <Link
          to="/login"
          className="hover:underline text-[10px] text-gray-600 hover:text-black transition-colors duration-200 text-center block text-left"
        >
          Voltar ao login
        </Link>
      </FieldGroup>
    </form>
  );
}
