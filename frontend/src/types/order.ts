export type OrderStatus = "PENDENTE" | "APROVADO" | "REJEITADO";

export interface Order {
  id: number;
  product: {
    id: number;
    name: string;
  };
  observations: string;
  status: OrderStatus;
  createdAt: string;
}
