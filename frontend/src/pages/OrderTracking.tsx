import { ArrowLeft, Battery, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import OrderRouteMap from "@/components/OrderRouteMap";

export default function OrderTracking() {
  return (
    <div className="w-full p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-muted-foreground uppercase">
            Acompanhamento
          </span>
          <h1 className="text-2xl font-bold">
            Pedido <span className="text-muted-foreground">#PED-0231</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Status em tempo real, rota do drone e detalhes da entrega.
          </p>
        </div>

        <Button variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para pedidos
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAPA */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Rota e posição do drone</CardTitle>
              <p className="text-sm text-muted-foreground">
                Visualização operacional da missão
              </p>
            </div>

            <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-semibold">
              Em rota
            </span>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* LEGENDA */}
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Base
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-blue-600" /> Destino
              </span>
              <span className="flex items-center gap-1">
                <Navigation className="w-3 h-3 text-red-600" /> Drone
              </span>
            </div>

            <div className="h-[420px] rounded-lg border overflow-hidden">
              <OrderRouteMap />
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Status</p>
                <p className="font-semibold text-blue-600">Em rota</p>
              </div>
              <div>
                <p className="text-muted-foreground">Tempo estimado</p>
                <p className="font-semibold">~12 min</p>
              </div>
              <div>
                <p className="text-muted-foreground">Distância</p>
                <p className="font-semibold">18 km</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RESUMO */}
        <Card>
          <CardHeader>
            <CardTitle>Resumo da Missão</CardTitle>
            <p className="text-sm text-muted-foreground">
              Informações do pedido e do drone
            </p>
          </CardHeader>

          <CardContent className="space-y-5 text-sm">
            <div className="space-y-2">
              <p className="font-semibold">Pedido</p>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Origem</span>
                <span>Hospital Municipal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Destino</span>
                <span>Comunidade São José</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Prioridade</span>
                <span className="text-red-600 font-semibold">Urgente</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="font-semibold">Carga</p>
              <ul className="list-disc list-inside text-xs">
                <li>Vacinas (2 caixas)</li>
                <li>Antibióticos (1 caixa)</li>
                <li>Equipamento térmico</li>
              </ul>
              <div className="flex justify-between mt-1">
                <span className="text-muted-foreground">Peso</span>
                <span>4,5 kg</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="font-semibold">Drone</p>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Modelo</span>
                <span>DX-04</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID</span>
                <span>DR-219</span>
              </div>

              <div>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Battery className="w-4 h-4" /> Bateria
                </span>
                <div className="h-2 bg-gray-200 rounded mt-1">
                  <div className="h-2 bg-green-600 rounded w-[64%]" />
                </div>
                <p className="text-xs mt-1">64% restante</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Velocidade</p>
                  <p className="font-semibold">38 km/h</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Altitude</p>
                  <p className="font-semibold">120 m</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
