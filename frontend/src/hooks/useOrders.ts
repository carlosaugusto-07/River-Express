import { useEffect, useState } from "react";
import { OrderService } from "@/services/orderService";
import type { Order } from "@/types/order";

export function useOrders(userId: number) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* =======================
     LOAD ORDERS
  ======================= */
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await OrderService.getMyOrders(userId);
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar pedidos");
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      load();
    }
  }, [userId]);

  /* =======================
     ADD ORDER (FROM DIALOG)
  ======================= */
  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  /* =======================
     APPROVE ORDER (MOCK)
  ======================= */
  const approveOrderOptimistic = (orderId: number) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: "APROVADO" } : o
      )
    );
  };

  return {
    orders,
    loading,
    error,
    addOrder,
    approveOrderOptimistic,
  };
}
