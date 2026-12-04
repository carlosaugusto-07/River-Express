// src/components/AddEquipamentDialog.tsx (Usando Sonner)

import React, { useEffect, useState } from "react";
// ⭐️ IMPORTAÇÃO DO SONNER
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  equipmentSchema,
  type FormState,
  type EquipmentType,
  type EquipmentStatus,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  // EquipmentWithId não é mais necessário aqui.
} from "@/schemas/equipamentsSchema";
// As chamadas de API (createEquipment, updateEquipment) foram movidas para o componente pai (Equipments.tsx)
// portanto, podem ser removidas deste arquivo, se não estiverem sendo usadas.
// Se as APIs abaixo NÃO são usadas neste arquivo, remova-as para limpar:
// import {
//   createEquipment,
//   updateEquipment,
// } from "@/services/equipmentService";

// Tipagem dos campos da primeira etapa
const STEP_1_FIELDS: (keyof FormState)[] = [
  "name",
  "type",
  "status",
  "weight",
  "width",
  "height",
  "brand",
  "speed",
  "cargoCapacity",
  "observations",
];

// ✅ CORREÇÃO AQUI: Mudando 'addEquipment' para esperar o tipo 'FormState'
// Isso resolve a incompatibilidade 'string | undefined' vs 'string' do campo 'id'
interface AddEquipmentDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  error: string; // Mantenho, apesar de não ser usado, para manter a compatibilidade da prop
  resetForm: () => void;
  addEquipment: (data: FormState) => Promise<void>; // 👈 CORREÇÃO PRINCIPAL
}

const INPUT_CLASS =
  "!text-xs text-black placeholder:text-[11px] font-normal border-[#D9D4CF] focus:border-black focus:ring-1 focus:ring-black/30 rounded-md h-8";
const ERROR_CLASS = "border-red-500";
const FIELD_LABEL_CLASS = "text-[11px] font-regular";
const BUTTON_CLASS =
  "bg-black text-white font-semibold h-7 text-[11px] rounded-md transition-all duration-200 hover:bg-black/90 disabled:opacity-60";

export default function AddEquipmentDialog({
  isOpen,
  setIsOpen,
  form,
  setForm,
  resetForm,
  addEquipment,
}: AddEquipmentDialogProps) {
  const [step, setStep] = useState(1);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id as keyof FormState]: undefined }));
    setApiError("");
  };
  const setFormValue = (id: keyof FormState, value: any) => {
    setForm((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
  };

  const handleTypeChange = (newType: EquipmentType) => {
    setForm((prev) => ({
      ...prev,
      type: newType,
      // Limpa os campos específicos do tipo antigo
      totalBatteryCapacity: newType === "Drone" ? prev.totalBatteryCapacity : "",
      batteryConsumptionPerMinute:
        newType === "Drone" ? prev.batteryConsumptionPerMinute : "",
      totalFuelCapacity:
        newType === "Embarcação" ? prev.totalFuelCapacity : "",
      fuelConsumptionPerHour:
        newType === "Embarcação" ? prev.fuelConsumptionPerHour : "",
    }));
    setFieldErrors((prev) => ({ ...prev, type: undefined }));
  };

  const getStep2Fields = (): (keyof FormState)[] => {
    return form.type === "Drone"
      ? ["totalBatteryCapacity", "batteryConsumptionPerMinute"]
      : form.type === "Embarcação"
      ? ["totalFuelCapacity", "fuelConsumptionPerHour"]
      : [];
  };

  const validateStep = (fields: (keyof FormState)[]) => {
    // Valida todo o schema, mas reporta erros apenas nos campos relevantes à etapa.
    const result = equipmentSchema.safeParse(form);

    if (!result.success) {
      const newErrors: Partial<Record<keyof FormState, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FormState;
        // Apenas considera erros para os campos pertencentes à etapa atual
        if (fields.includes(field)) {
          newErrors[field] = issue.message;
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setFieldErrors(newErrors);
        toast.error(
          "Por favor, preencha todos os campos obrigatórios da etapa.",
          {
            duration: 3000,
          }
        );
        return false;
      }
    }
    setFieldErrors({});
    return true;
  };

  const handleNextStep = () => {
    if (validateStep(STEP_1_FIELDS)) {
      const step2Fields = getStep2Fields();
      if (step2Fields.length > 0) {
        // Se houver campos específicos, avança para a etapa 2
        setStep((s) => s + 1);
      } else {
        // Se for um tipo sem atributos especiais (salva direto)
        handleAddEquipment();
      }
    }
  };
  
  // Reseta os estados internos ao abrir o diálogo
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFieldErrors({});
      setApiError("");
    }
  }, [isOpen]);

  const closeDialog = () => {
    resetForm();
    setStep(1);
    setFieldErrors({});
    setApiError("");
    setIsOpen(false);
  };

  const handleAddEquipment = async () => {
    // Se estiver na etapa 2, valida os campos da etapa 2. Se for chamado da etapa 1 (sem campos específicos), valida os campos da etapa 1.
    const fieldsToValidate = step === 2 ? getStep2Fields() : STEP_1_FIELDS;

    if (!validateStep(fieldsToValidate)) return;
    
    // Se a validação do último passo passar (ou se for chamado da etapa 1 sem etapa 2), prossegue para salvar
    setIsLoading(true);

    try {
      // ✅ CHAMADA CORRIGIDA: addEquipment(form) está correto, pois a prop espera FormState
      await addEquipment(form); 

      // Se a chamada for bem-sucedida (tratada no pai), fecha e mostra o toast
      closeDialog();
      toast.success(form.id ? "Equipamento atualizado com sucesso!" : "Equipamento criado com sucesso!");
    } catch (error) {
      // O erro é tratado no pai, mas aqui mostramos um feedback genérico
      console.error(error);
      toast.error("Erro ao salvar equipamento. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeDialog}>
      <DialogContent className="sm:max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-sm p-6 bg-white border border-gray-200">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-semibold text-black">
            {form.id ? "Editar Equipamento" : "Adicionar Equipamento"}
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            {step === 1 && "Informações gerais do equipamento."}
            {step === 2 &&
              (form.type === "Drone"
                ? "Detalhes de autonomia do drone (Bateria)."
                : "Detalhes de autonomia da embarcação (Combustível).")}
          </DialogDescription>
        </DialogHeader>
        {/* FORMULARIO */}
        <div className="mt-4 space-y-5">
          {apiError && (
            <p className="text-red-600 text-sm text-center font-medium">
              ⚠️ Erro da API: {apiError}
            </p>
          )}
          {step === 1 && (
            <>
              {/* NOME */}
              <Field className="gap-2">
                <FieldLabel className={FIELD_LABEL_CLASS}>Nome</FieldLabel>
                <Input
                  id="name"
                  placeholder="Ex: Drone A1"
                  value={form.name}
                  onChange={handleInputChange}
                  className={`${INPUT_CLASS} ${
                    fieldErrors.name ? ERROR_CLASS : ""
                  }`}
                />
                {fieldErrors.name && (
                  <p className="text-red-500 text-[10px]">{fieldErrors.name}</p>
                )}
              </Field>

              {/* TIPO / STATUS */}
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Tipo</FieldLabel>
                  <Select value={form.type} onValueChange={handleTypeChange}>
                    <SelectTrigger
                      className={`h-8 w-full ${
                        fieldErrors.type ? ERROR_CLASS : ""
                      }`}
                    >
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPE_OPTIONS.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldErrors.type && (
                    <p className="text-red-500 text-[10px]">
                      {fieldErrors.type}
                    </p>
                  )}
                </Field>

                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Status</FieldLabel>
                  <Select
                    value={form.status}
                    onValueChange={(v) =>
                      setFormValue("status", v as EquipmentStatus)
                    }
                  >
                    <SelectTrigger
                      className={`h-8 w-full ${
                        fieldErrors.status ? ERROR_CLASS : ""
                      }`}
                    >
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                </Field>
              </FieldGroup>

              {/* CAMPOS GERAIS: Peso / Largura */}
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Peso</FieldLabel>
                  <Input
                    id="weight"
                    placeholder="Ex: 3.5kg"
                    value={form.weight}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.weight ? ERROR_CLASS : ""
                    }`}
                  />
                  
                </Field>
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Largura</FieldLabel>
                  <Input
                    id="width"
                    placeholder="Ex: 30cm"
                    value={form.width}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.width ? ERROR_CLASS : ""
                    }`}
                  />
                  
                </Field>
              </FieldGroup>

              {/* CAMPOS GERAIS: Altura */}
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Altura</FieldLabel>
                  <Input
                    id="height"
                    placeholder="Ex: 20cm"
                    value={form.height}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.height ? ERROR_CLASS : ""
                    }`}
                  />
                  
                </Field>
                {/* Campo vazio para manter a grade de 2 colunas, ou preencher com outro campo. */}
                <div /> 
              </FieldGroup>

              {/* CAMPOS GERAIS: Marca / Velocidade */}
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Marca</FieldLabel>
                  <Input
                    id="brand"
                    placeholder="Ex: DJI"
                    value={form.brand}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.brand ? ERROR_CLASS : ""
                    }`}
                  />
                  {fieldErrors.brand && (
                    <p className="text-red-500 text-[10px]">
                      {fieldErrors.brand}
                    </p>
                  )}
                </Field>
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>Velocidade</FieldLabel>
                  <Input
                    id="speed"
                    placeholder="Ex: 60 km/h"
                    value={form.speed || ""}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.speed ? ERROR_CLASS : ""
                    }`}
                  />
                  
                </Field>
              </FieldGroup>

              {/* CAMPOS GERAIS: Capacidade de Carga */}
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className={FIELD_LABEL_CLASS}>
                    Capacidade Carga
                  </FieldLabel>
                  <Input
                    id="cargoCapacity"
                    placeholder="Ex: 5kg"
                    value={form.cargoCapacity || ""}
                    onChange={handleInputChange}
                    className={`${INPUT_CLASS} ${
                      fieldErrors.cargoCapacity ? ERROR_CLASS : ""
                    }`}
                  />
                  {fieldErrors.cargoCapacity && (
                    <p className="text-red-500 text-[10px]">
                      {fieldErrors.cargoCapacity}
                    </p>
                  )}
                </Field>
                {/* Campo vazio para manter a grade de 2 colunas, ou preencher com outro campo. */}
                <div /> 
              </FieldGroup>

              {/* NOVO CAMPO: Observações */}
              <Field className="gap-2">
                <FieldLabel className={FIELD_LABEL_CLASS}>
                  Observações
                </FieldLabel>
                <Textarea
                  id="observations"
                  placeholder="Notas importantes sobre o equipamento..."
                  value={form.observations || ""}
                  onChange={handleInputChange}
                  className={`${INPUT_CLASS} ${
                    fieldErrors.observations ? ERROR_CLASS : ""
                  }`}
                />
                
              </Field>
            </>
          )}

          {/* ETAPA 2 — DINÂMICA (ATRIBUTOS ESPECÍFICOS) */}
          {step === 2 && (
            <FieldGroup className="space-y-5">
              {form.type === "Drone" && (
                <>
                  <Field className="gap-2">
                    <FieldLabel className={FIELD_LABEL_CLASS}>
                      Capacidade Total da Bateria (mAh)
                    </FieldLabel>
                    <Input
                      id="totalBatteryCapacity"
                      placeholder="Ex: 10000"
                      value={form.totalBatteryCapacity || ""}
                      onChange={handleInputChange}
                      className={`${INPUT_CLASS} ${
                        fieldErrors.totalBatteryCapacity ? ERROR_CLASS : ""
                      }`}
                    />
                    {fieldErrors.totalBatteryCapacity && (
                      <p className="text-red-500 text-[10px]">
                        {fieldErrors.totalBatteryCapacity}
                      </p>
                    )}
                  </Field>
                  <Field className="gap-2">
                    <FieldLabel className={FIELD_LABEL_CLASS}>
                      Consumo por Minuto (mAh/min)
                    </FieldLabel>
                    <Input
                      id="batteryConsumptionPerMinute"
                      placeholder="Ex: 400"
                      value={form.batteryConsumptionPerMinute || ""}
                      onChange={handleInputChange}
                      className={`${INPUT_CLASS} ${
                        fieldErrors.batteryConsumptionPerMinute
                          ? ERROR_CLASS
                          : ""
                      }`}
                    />
                    {fieldErrors.batteryConsumptionPerMinute && (
                      <p className="text-red-500 text-[10px]">
                        {fieldErrors.batteryConsumptionPerMinute}
                      </p>
                    )}
                  </Field>
                </>
              )}

              {form.type === "Embarcação" && (
                <>
                  <Field className="gap-2">
                    <FieldLabel className={FIELD_LABEL_CLASS}>
                      Capacidade Total do Tanque (Litros)
                    </FieldLabel>
                    <Input
                      id="totalFuelCapacity"
                      placeholder="Ex: 150 Litros"
                      value={form.totalFuelCapacity || ""}
                      onChange={handleInputChange}
                      className={`${INPUT_CLASS} ${
                        fieldErrors.totalFuelCapacity ? ERROR_CLASS : ""
                      }`}
                    />
                    {fieldErrors.totalFuelCapacity && (
                      <p className="text-red-500 text-[10px]">
                        {fieldErrors.totalFuelCapacity}
                      </p>
                    )}
                  </Field>
                  <Field className="gap-2">
                    <FieldLabel className={FIELD_LABEL_CLASS}>
                      Consumo de Combustível por Hora (L/h)
                    </FieldLabel>
                    <Input
                      id="fuelConsumptionPerHour"
                      placeholder="Ex: 5.2 L/h"
                      value={form.fuelConsumptionPerHour || ""}
                      onChange={handleInputChange}
                      className={`${INPUT_CLASS} ${
                        fieldErrors.fuelConsumptionPerHour ? ERROR_CLASS : ""
                      }`}
                    />
                    {fieldErrors.fuelConsumptionPerHour && (
                      <p className="text-red-500 text-[10px]">
                        {fieldErrors.fuelConsumptionPerHour}
                      </p>
                    )}
                  </Field>
                </>
              )}
            </FieldGroup>
          )}
        </div>

        {/* BOTÕES */}
        <FieldGroup
          className={`flex flex-row w-full items-center pt-6 border-t mt-5 gap-3 ${
            step === 2 ? "justify-end" : "justify-center"
          }`}
        >
          {step === 1 && (
            <FieldGroup className="flex flex-1 gap-3 w-full">
              <Button
                variant="outline"
                type="button"
                onClick={closeDialog}
                className="flex-1 h-7 text-[11px] border border-gray-300 rounded-md transition-all duration-200 hover:bg-gray-100"
              >
                Cancelar
              </Button>
              <Button
                type="button"
                onClick={handleNextStep}
                className={`flex-1 ${BUTTON_CLASS}`}
              >
                Próximo
              </Button>
            </FieldGroup>
          )}

          {step === 2 && (
            <>
              <Button
                variant="outline"
                type="button"
                onClick={closeDialog}
                className="w-[100px] h-7 text-[11px] border border-gray-300 rounded-md transition-all duration-200 hover:bg-gray-100"
              >
                Cancelar
              </Button>
              <Button
                variant="secondary"
                type="button"
                onClick={() => setStep(1)}
                className="w-[70px] h-7 text-[11px] bg-gray-200 text-black font-semibold rounded-md transition-all duration-200 hover:bg-gray-300"
              >
                Voltar
              </Button>
              <Button
                type="button"
                onClick={handleAddEquipment}
                disabled={isLoading}
                className={`w-[90px] ${BUTTON_CLASS}`}
              >
                {isLoading ? "Salvando..." : "Salvar"}
              </Button>
            </>
          )}
        </FieldGroup>
      </DialogContent>
    </Dialog>
  );
}