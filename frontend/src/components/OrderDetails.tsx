import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import OrderRouteMap from "@/components/OrderRouteMap";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  /* MOCK — depois vem do backend */
  const order = {
    id,
    status: "APROVADO",
    hospital: "Hospital Municipal Rio Amazonas",
    destination: "Comunidade Ribeirinha São José",
    priority: "Urgente",
    payload: "Medicamentos refrigerados",
    weight: "4,5 kg",
    drone: {
      model: "DX-04",
      code: "DR-219",
      battery: 64,
      speed: "38 km/h",
      altitude: "120 m",
      eta: "12 min",
      distance: "18 km",
    },
    products: [
      { name: "Insulina", quantity: 4 },
      { name: "Vacina", quantity: 2 },
    ],
    equipments: ["Drone DX-04", "Sensor térmico"],
    boxes: ["Caixa térmica", "Proteção anti-impacto"],
    route: [
      [-3.119, -60.021],
      [-3.135, -60.045],
    ],
  };

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-muted-foreground">
            ACOMPANHAMENTO
          </span>
          <h1 className="text-2xl font-bold">
            Pedido #{order.id}
          </h1>
          <p className="text-sm text-muted-foreground">
            Visualize a rota do drone e os detalhes da missão
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => navigate("/orders")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para pedidos
        </Button>
      </div>

      {/* GRID PRINCIPAL */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* MAPA */}
        <Card className="lg:col-span-2">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  Rota e posição do drone
                </h3>
                <p className="text-xs text-muted-foreground">
                  Mapa operacional • Atualizado há 12s
                </p>
              </div>

              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                Em rota para entrega
              </span>
            </div>

            <div className="relative h-[420px] rounded-lg overflow-hidden border">
              <OrderRouteMap route={order.route} />
            </div>

            <div className="grid grid-cols-3 text-sm pt-2">
              <div>
                <span className="text-muted-foreground">
                  Status
                </span>
                <p className="font-medium">Em rota</p>
              </div>
              <div>
                <span className="text-muted-foreground">
                  Tempo estimado
                </span>
                <p className="font-medium">
                  ~{order.drone.eta}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">
                  Distância
                </span>
                <p className="font-medium">
                  {order.drone.distance}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RESUMO DA MISSÃO */}
        <Card>
          <CardContent className="p-4 space-y-4 text-sm">
            <div>
              <h3 className="font-semibold mb-2">
                Resumo da Missão
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-muted-foreground">
                    Hospital
                  </span>
                  <p>{order.hospital}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">
                    Destino
                  </span>
                  <p>{order.destination}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">
                    Prioridade
                  </span>
                  <p className="font-medium">
                    {order.priority}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">
                    Peso estimado
                  </span>
                  <p>{order.weight}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-1">
                Drone designado
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div>Modelo: {order.drone.model}</div>
                <div>ID: {order.drone.code}</div>
                <div>
                  Bateria: {order.drone.battery}%
                </div>
                <div>
                  Velocidade: {order.drone.speed}
                </div>
                <div>
                  Altitude: {order.drone.altitude}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-1">
                Carga transportada
              </h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {order.products.map((p, i) => (
                  <li key={i}>
                    {p.name} — {p.quantity}x
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-1">
                Embalagens
              </h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {order.boxes.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
