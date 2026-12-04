// components/AddPackagingDialog.tsx

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Assumindo que Field, FieldGroup, FieldLabel são componentes customizados ou adaptados
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "./ui/field"; 
import { Input } from "./ui/input"; 
import { Button } from "./ui/button"; 
import { Textarea } from "@/components/ui/textarea"; 

// Importando o schema simplificado
import {
  packagingSchema,
  type PackagingFormState,
} from "@/schemas/packagingSchema"; 
import { z } from "zod";


// A interface de props do diálogo, usando a tipagem PackagingFormState
interface AddPackagingDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  form: PackagingFormState;
  setForm: React.Dispatch<React.SetStateAction<PackagingFormState>>;
  resetForm: () => void;
  addPackagingItem: (data: PackagingFormState) => void; 
}

// Classes de Estilo Reutilizáveis
const INPUT_CLASS = "!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8";
const ERROR_CLASS = "border-red-500";
const FIELD_LABEL_CLASS = "text-[11px] font-regular";
const BUTTON_CLASS = "bg-black text-white font-semibold h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60";


export default function AddPackagingDialog({
  isOpen,
  setIsOpen,
  form,
  setForm,
  resetForm,
  addPackagingItem,
}: AddPackagingDialogProps) {
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof PackagingFormState, string>>
  >({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id as keyof PackagingFormState]: undefined }));
  };

  // A função setFormValue não é mais estritamente necessária, pois não há Selects,
  // mas vamos mantê-la simples no handleInputChange.

  const closeDialog = () => {
    resetForm();
    setFieldErrors({});
    setIsOpen(false); 
  };
  
  const handleAddPackaging = () => {
    const result = packagingSchema.safeParse(form);

    if (!result.success) {
      const newErrors: Partial<Record<keyof PackagingFormState, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof PackagingFormState;
        newErrors[field] = issue.message;
      });

      setFieldErrors(newErrors);
      return;
    }
    
    setFieldErrors({});
    addPackagingItem(result.data); 
    closeDialog(); 
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeDialog}>
      <DialogContent 
          className="sm:max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-sm p-6 bg-white border border-gray-200"
      > 
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-semibold text-black">
            Adicionar Embalagem
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Preencha as especificações da embalagem.
          </DialogDescription>
        </DialogHeader>

        {/* FORMULÁRIO */}
        <div className="mt-4 space-y-5">
          {/* NOME / CAPACIDADE */}
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Nome da Embalagem</FieldLabel>
              <Input
                id="name"
                placeholder="Ex: Pote Plástico 250ml"
                value={form.name}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.name ? ERROR_CLASS : ""}`}
              />
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Capacidade (ml, g, etc.)</FieldLabel>
              <Input
                id="capacity"
                placeholder="Ex: 500ml"
                value={form.capacity}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.capacity ? ERROR_CLASS : ""}`}
              />
            </Field>
          </FieldGroup>

          {/* DIMENSÕES: LARGURA / ALTURA / PROFUNDIDADE */}
          <FieldGroup className="grid grid-cols-3 gap-4">
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Largura (cm)</FieldLabel>
              <Input
                id="width"
                placeholder="Ex: 8 cm"
                value={form.width}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.width ? ERROR_CLASS : ""}`}
              />
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Altura (cm)</FieldLabel>
              <Input
                id="height"
                placeholder="Ex: 20 cm"
                value={form.height}
                onChange={handleInputChange}
                className={`${INPUT_CLASS} ${fieldErrors.height ? ERROR_CLASS : ""}`}
              />
            </Field>
            <Field className="gap-2">
              <FieldLabel className={FIELD_LABEL_CLASS}>Profundidade (Opcional)</FieldLabel>
              <Input
                id="depth"
                placeholder="Ex: 5 cm (ou Diâmetro)"
                value={form.depth || ""}
                onChange={handleInputChange}
                className={`${INPUT_CLASS}`}
              />
            </Field>
          </FieldGroup>
          
          {/* VALIDADE */}
          <Field className="gap-2">
            <FieldLabel className={FIELD_LABEL_CLASS}>Vida Útil/Validade da Embalagem</FieldLabel>
            <Input
              id="shelfLife"
              placeholder="Ex: 365 dias (ou 'Indeterminada')"
              value={form.shelfLife}
              onChange={handleInputChange}
              className={`${INPUT_CLASS} ${fieldErrors.shelfLife ? ERROR_CLASS : ""}`}
            />
          </Field>
          
          {/* DESCRIÇÃO */}
          <Field className="gap-2">
            <FieldLabel className={FIELD_LABEL_CLASS}>Descrição / Notas de Uso (Opcional)</FieldLabel>
            <Textarea
              id="description"
              placeholder="Notas sobre o formato, material exato ou uso."
              value={form.description || ""}
              onChange={handleInputChange}
              className={`h-16 ${INPUT_CLASS} ${fieldErrors.description ? ERROR_CLASS : ""}`}
            />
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
            onClick={handleAddPackaging}
            className={`w-[100px] ${BUTTON_CLASS}`}
          >
            Salvar
          </Button>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  );
}