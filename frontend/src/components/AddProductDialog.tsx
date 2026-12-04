import React, { useState } from "react";
// ⭐️ IMPORTAÇÃO DO SONNER
import { toast } from "sonner"; 

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  Field,
  FieldGroup,
  FieldLabel,
} from "./ui/field"; 
import { Input } from "./ui/input"; 
import { Button } from "./ui/button"; 
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"; 
import { Textarea } from "@/components/ui/textarea"; 


import {
  productSchema,
  type ProductFormState,
  type ProductStatus,
  type ProductMaterial,
  ProductStatusOptions, // Usando ENUM do backend para values
  ProductMaterialOptions, // Usando ENUM do backend para values
} from "@/schemas/productSchema"; 


// =========================================================
// PROPS
// =========================================================
interface AddProductDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  form: ProductFormState;
  setForm: React.Dispatch<React.SetStateAction<ProductFormState>>;
  resetForm: () => void;
  // addProduct agora é assíncrono para tratar a chamada da API
  addProduct: (data: ProductFormState) => Promise<void>; 
}

// =========================================================
// ESTILOS REUTILIZÁVEIS
// =========================================================
const INPUT_CLASS = "!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8";
const ERROR_CLASS = "border-red-500";
const FIELD_LABEL_CLASS = "text-[11px] font-regular";
const BUTTON_CLASS = "bg-black text-white font-semibold h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60";


// =========================================================
// COMPONENTE
// =========================================================
export default function AddProductDialog({
  isOpen,
  setIsOpen,
  form,
  setForm,
  resetForm,
  addProduct,
}: AddProductDialogProps) {
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ProductFormState, string>>
  >({});
  const [isLoading, setIsLoading] = useState(false); // 🌟 Estado de Loading
  // Note: Mantive a simplicidade, tratando erros de API no componente pai (Products.tsx) 
  // e apenas mostrando o toast aqui.

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id as keyof ProductFormState]: undefined }));
  };

  const setFormValue = (id: keyof ProductFormState, value: any) => {
    setForm((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
  };

  const closeDialog = () => {
    resetForm();
    setFieldErrors({});
    setIsLoading(false); // Garante que o estado de loading é resetado
    setIsOpen(false); 
  };
  
  // Função auxiliar para formatar ENUMs para exibição amigável
  const formatEnumForDisplay = (value: string): string => {
    return value.replace('_', ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  };

  const handleAddProduct = async () => {
    // 1. Validação Zod
    const result = productSchema.safeParse(form);

    if (!result.success) {
      const newErrors: Partial<Record<keyof ProductFormState, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ProductFormState;
        newErrors[field] = issue.message;
      });

      setFieldErrors(newErrors);
      toast.error("Por favor, corrija os erros do formulário."); // 🌟 Notificação de erro de validação
      return;
    }
    
    setFieldErrors({});
    setIsLoading(true); // 🌟 Ativa o loading

    try {
      // 2. Chamada da API com o estado do formulário (strings)
      await addProduct(form);

      // 🌟 Notificação de sucesso (Adicionar/Editar)
      toast.success(form.id ? "Embalagem atualizada com sucesso!" : "Embalagem criada com sucesso!");

      closeDialog(); 
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      // 🌟 Notificação de erro da API
      toast.error("Erro ao salvar a embalagem. Verifique os dados e tente novamente.");
    } finally {
      setIsLoading(false); // 🌟 Desativa o loading
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeDialog}>
      <DialogContent 
          className="sm:max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-sm p-6 bg-white border border-gray-200"
      > 
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-semibold text-black">
            {form.id ? "Editar Embalagem" : "Adicionar Embalagem"}
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            {form.id ? "Ajuste os dados da embalagem existente." : "Cadastre um novo item de embalagem."}
          </DialogDescription>
        </DialogHeader>

        {/* FORMULÁRIO */}
        <div className="mt-4 space-y-5">
          {/* NOME / CAPACIDADE */}
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Nome da Embalagem <span className="text-red-500">*</span></FieldLabel>
              <Input
                id="name"
                placeholder="Ex: Garrafa PET 500ml"
                value={form.name}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.name ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.name && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.name}</p>}
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Capacidade (ml/g)</FieldLabel>
              <Input
                id="capacity"
                placeholder="Ex: 500"
                value={form.capacity}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.capacity ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.capacity && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.capacity}</p>}
            </Field>
          </FieldGroup>

          {/* MATERIAL / STATUS */}
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Material <span className="text-red-500">*</span></FieldLabel>
              <Select
                value={form.material}
                onValueChange={(v) => setFormValue("material", v as ProductMaterial)}
              >
                <SelectTrigger className={`h-8 w-full ${fieldErrors.material ? ERROR_CLASS : ""}`}>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  {ProductMaterialOptions.map((mat) => (
                    <SelectItem key={mat} value={mat}>
                      {formatEnumForDisplay(mat)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
                {fieldErrors.material && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.material}</p>}
            </Field>

            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Status de Controle <span className="text-red-500">*</span></FieldLabel>
              <Select
                value={form.status}
                onValueChange={(v) => setFormValue("status", v as ProductStatus)}
              >
                <SelectTrigger className={`h-8 w-full ${fieldErrors.status ? ERROR_CLASS : ""}`}>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  {ProductStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {formatEnumForDisplay(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
                {fieldErrors.status && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.status}</p>}
            </Field>
          </FieldGroup>

          {/* LARGURA / ALTURA */}
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Largura (cm)</FieldLabel>
              <Input
                id="width"
                placeholder="Ex: 8"
                value={form.width}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.width ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.width && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.width}</p>}
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Altura (cm)</FieldLabel>
              <Input
                id="height"
                placeholder="Ex: 20"
                value={form.height}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.height ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.height && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.height}</p>}
            </Field>
          </FieldGroup>
          
          {/* VALIDADE / MARCA */}
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Vida Útil/Validade (dias)</FieldLabel>
              <Input
                id="shelfLife"
                placeholder="Ex: 365"
                value={form.shelfLife}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.shelfLife ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.shelfLife && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.shelfLife}</p>}
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Marca (Fabricante) <span className="text-red-500">*</span></FieldLabel>
              <Input
                id="brand"
                placeholder="Ex: Vidro Forte S.A."
                value={form.brand}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.brand ? ERROR_CLASS : ""}`}
              />
                {fieldErrors.brand && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.brand}</p>}
            </Field>
          </FieldGroup>

          {/* MODELO / DESCRIÇÃO */}
          <Field className="gap-2">
            <FieldLabel className={FIELD_LABEL_CLASS}>Modelo (Opcional)</FieldLabel>
            <Input
              id="model"
              placeholder="Ex: Modelo Standard R5"
              value={form.model || ""}
              onChange={handleInputChange}
              className={`${INPUT_CLASS}`}
            />
          </Field>
          
          <Field className="gap-2">
            <FieldLabel className={FIELD_LABEL_CLASS}>Descrição / Notas de Uso</FieldLabel>
            <Textarea
              id="description"
              placeholder="Notas sobre o uso, manuseio ou especificações técnicas."
              value={form.description || ""}
              onChange={handleInputChange}
              className={`h-16 ${INPUT_CLASS} ${fieldErrors.description ? ERROR_CLASS : ""}`}
            />
                {fieldErrors.description && <p className="text-red-500 text-[10px] mt-1">{fieldErrors.description}</p>}
          </Field>
        </div>

        {/* BOTÕES DE AÇÃO */}
        <FieldGroup 
            className="flex flex-row w-full items-center pt-6 border-t mt-5 gap-3 justify-end"
        > 
          <Button
            variant="outline"
            type="button"
            onClick={closeDialog}
            className="w-[100px] h-7 text-[11px] border border-gray-300 rounded-md transition-all duration-200 hover:bg-gray-100"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleAddProduct}
            disabled={isLoading} // 🌟 Desativa durante o carregamento
            className={`w-[100px] ${BUTTON_CLASS}`}
          >
            {isLoading ? "Salvando..." : "Salvar"} {/* 🌟 Exibe estado de loading */}
          </Button>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  );
}