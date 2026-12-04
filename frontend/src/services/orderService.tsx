
import api from "@/api/axios";
import type { Order } from "@/types/order";

export const OrderService = {
  // USER
  createOrder: async (data: {
    userId: number;
    productId: number;
    observations: string;
  }) => {
    const response = await api.post<Order>("/orders", null, {
      params: data,
    });
    return response.data;
  },

  getMyOrders: async (userId: number) => {
    const response = await api.get<Order[]>("/orders", {
      params: { userId },
    });
    return response.data;
  },

  // ADMIN
  approveOrder: async (orderId: number) => {
    const response = await api.put<Order>(
      `/admin/orders/${orderId}/approve`
    );
    return response.data;
  },
};
