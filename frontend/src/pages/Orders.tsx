import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { ShoppingBag, CheckCircle, Clock } from "lucide-react";

import AddOrderDialog from "@/components/AddOrderDialog";
import { useOrders } from "@/hooks/useOrders";

export default function Orders() {
  const navigate = useNavigate();
  const userId = 1; // depois vem do auth

  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    orders,
    loading,
    error,
    addOrder,
    approveOrderOptimistic,
  } = useOrders(userId);

  if (loading) {
    return <p className="p-6">Carregando pedidos...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="w-full p-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Meus Pedidos</h1>
          <p className="text-sm text-muted-foreground">
            Acompanhe o status e os detalhes das entregas
          </p>
        </div>

        <Button onClick={() => setDialogOpen(true)}>
          + Novo Pedido
        </Button>
      </div>

      <AddOrderDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        addOrder={addOrder}
      />

      <Separator />

      {/* EMPTY STATE */}
      {orders.length === 0 ? (
        <Card className="p-12 flex flex-col items-center border-dashed">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">
            Nenhum pedido realizado
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                {/* INFO */}
                <div>
                  <CardTitle className="text-base">
                    Pedido {order.id}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Produto: {order.productName} • Quantidade:{" "}
                    {order.quantity}
                  </p>
                </div>

                {/* STATUS + ACTION */}
                <div className="flex items-center gap-3">
                  {order.status === "PENDENTE" ? (
                    <span className="flex items-center gap-1 text-xs font-semibold text-yellow-600">
                      <Clock className="w-4 h-4" />
                      PENDENTE
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      APROVADO
                    </span>
                  )}

                  {order.status === "PENDENTE" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        approveOrderOptimistic(order.id)
                      }
                    >
                      Simular aprovação
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() =>
                        navigate(`/orders/${order.id}`)
                      }
                    >
                      Ver acompanhamento
                    </Button>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {order.status === "PENDENTE"
                    ? "Este pedido ainda está aguardando aprovação do administrador."
                    : "Pedido aprovado. Acompanhe a missão do drone em tempo real."}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
