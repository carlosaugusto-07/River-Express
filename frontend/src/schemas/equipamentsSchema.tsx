import { z } from "zod";

/* =========================
   ENUMS / OPTIONS
========================= */

export const STATUS_OPTIONS = [
  "Disponível",
  "Indisponível",
] as const;

export type EquipmentStatus = (typeof STATUS_OPTIONS)[number];

export const TYPE_OPTIONS = ["Drone", "Embarcação"] as const;
export type EquipmentType = (typeof TYPE_OPTIONS)[number];

/* =========================
   BASE SCHEMA
========================= */

// 🔥 SCHEMA BASE NÃO TEM ID
const baseEquipmentSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres."),

  type: z.enum(TYPE_OPTIONS, {
    message: "Selecione o tipo de equipamento.",
  }),

  status: z.enum(STATUS_OPTIONS, {
    message: "Selecione o status.",
  }),

  width: z.string().min(1, "Largura é obrigatória."),
  height: z.string().min(1, "Altura é obrigatória."),
  weight: z.string().min(1, "Peso é obrigatório."),

  speed: z.string().min(1, "Velocidade é obrigatória."),
  cargoCapacity: z.string().min(1, "Capacidade de carga é obrigatória."),

  brand: z.string().min(1, "Marca é obrigatória."),
  observations: z.string().optional(),
});

/* =========================
   DRONE
========================= */

const droneFieldsSchema = z.object({
  totalBatteryCapacity: z.string().min(1),
  batteryConsumptionPerMinute: z.string().min(1),
});

/* =========================
   EMBARCAÇÃO
========================= */

const boatFieldsSchema = z.object({
  totalFuelCapacity: z.string().min(1),
  fuelConsumptionPerHour: z.string().min(1),
});

/* =========================
   SCHEMA FINAL
========================= */

export const equipmentSchema = baseEquipmentSchema
  .extend({
    // Drone
    totalBatteryCapacity: z.string().optional(),
    batteryConsumptionPerMinute: z.string().optional(),

    // Embarcação
    totalFuelCapacity: z.string().optional(),
    fuelConsumptionPerHour: z.string().optional(),
  })
  .superRefine((data, ctx) => {
  /* ===== DRONE ===== */
  if (data.type === "Drone") {
    const result = droneFieldsSchema.safeParse(data);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: issue.message,
          path: issue.path,
        });
      });
    }
  }

  /* ===== EMBARCAÇÃO ===== */
  if (data.type === "Embarcação") {
    const result = boatFieldsSchema.safeParse(data);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: issue.message,
          path: issue.path,
        });
      });
    }
  }
});


// 🔥 FormState agora SUPORTA ID
export type FormState = z.infer<typeof equipmentSchema> & {
  id?: string;
};

// 🔥 Tipo explícito para listas
export type EquipmentWithId = FormState & {
  id: string;
};
