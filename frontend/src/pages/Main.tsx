import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { PieChart, Pie, Cell } from "recharts";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
// ⭐️ IMPORTANDO AS FUNÇÕES CORRETAS
import { getLocalUserProfile, type UserProfileData } from "@/services/userService";

/* ========= CONFIG GRÁFICO DE LINHA (obrigatório no shadcn) ========= */
const chartConfig: ChartConfig = {
  views: {
    label: "Visualizações",
    color: "hsl(var(--chart-1))",
  },
};

/* ========= DADOS (MOCK) ========= */
const lineData = [
  { month: "Jan", vendas: 400 },
  { month: "Fev", vendas: 620 },
  { month: "Mar", vendas: 900 },
  { month: "Abr", vendas: 750 },
  { month: "Mai", vendas: 1100 },
  { month: "Jun", vendas: 980 },
];

const pieData = [
  { name: "Funcionando", value: 65, color: "#4ade80" }, 
  { name: "Manutenção", value: 25, color: "#fbbf24" }, 
  { name: "Inativo", value: 10, color: "#ef4444" }, 
];

const lastOrders = [
  { id: "#00121", cliente: "João Pedro", valor: "R$ 420,00", status: "Concluído" },
  { id: "#00122", cliente: "Maria Clara", valor: "R$ 810,00", status: "Pendente" },
  { id: "#00123", cliente: "Ricardo Silva", valor: "R$ 125,00", status: "Cancelado" },
  { id: "#00124", cliente: "Ana Lima", valor: "R$ 710,00", status: "Concluído" },
];

export default function Main() {
  const [user, setUser] = useState<UserProfileData | null>(null);

  useEffect(() => {
    // Carrega o usuário assim que o componente for montado
    const profile = getLocalUserProfile();
    setUser(profile);
  }, []); // Rodará apenas uma vez

  if (!user) {
    // Exibe um fallback enquanto o perfil é carregado (lido do cookie)
    return <div>Carregando Dashboard...</div>;
  }
  return (
    <div className="px-6 py-4 flex flex-col gap-8">

      {/* HEADER DA PÁGINA */}
      <div className="flex flex-col">
        <span className="text-sm text-muted-foreground">Bem-vindo,</span>
        {/* ⭐️ USANDO O NOME DO USUÁRIO LIDO DO COOKIE */}
        <span className="text-3xl font-semibold tracking-tight">{user.name.split(' ')[0] || 'Usuário'}</span>
      </div>

      {/* GRID DOS CARDS SUPERIORES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { title: "Equipamentos Ativos", value: 128, progress: 78, desc: "78% em operação" },
          { title: "Pedidos", value: 54, badge: "+12% este mês" },
          { title: "Clientes Ativos", value: 312, desc: "Últimos 30 dias" },
          { title: "Manutenções", value: 14, progress: 42, desc: "42% concluídas" },
        ].map((card, i) => (
          <Card
            key={i}
            className="border border-border/70 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-semibold">{card.value}</p>

              {card.progress !== undefined && (
                <>
                  <Progress value={card.progress} className="mt-3" />
                  <p className="text-xs text-muted-foreground mt-1">{card.desc}</p>
                </>
              )}

              {card.badge && (
                <Badge variant="secondary" className="mt-2 text-xs">
                  {card.badge}
                </Badge>
              )}

              {card.desc && !card.progress && (
                <p className="text-xs text-muted-foreground mt-1">{card.desc}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* GRÁFICO DE LINHA */}
      <Card className="w-full border border-border/70 shadow-sm hover:shadow-md transition">
        <CardHeader>
          <CardTitle className="text-sm">Vendas Mensais</CardTitle>
        </CardHeader>

        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px]">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="4 4" opacity={0.5} />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <ChartTooltip content={<ChartTooltipContent />} />

              <Line
                type="monotone"
                dataKey="vendas"
                stroke="hsl(var(--chart-1))"
                strokeWidth={3}
                dot={{ r: 3, strokeWidth: 2 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* GRID: PIZZA + TABELA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* PIE CHART */}
        <Card className="lg:col-span-1 overflow-hidden border border-border/70 shadow-sm hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-sm">Status dos Equipamentos</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col items-center justify-center pb-6">
            <PieChart width={240} height={240}>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={80}
                paddingAngle={3}
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>

            {/* LEGENDA */}
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: item.color }}
                  />
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    {item.name}: <strong>{item.value}%</strong>
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* TABELA */}
        <Card className="lg:col-span-2 border border-border/70 shadow-sm hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-sm">Últimos Pedidos</CardTitle>
            <Separator className="mt-2" />
          </CardHeader>

          <CardContent>
            <ScrollArea className="h-64">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {lastOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7 rounded-md">
                            <AvatarImage
                              src={`https://api.dicebear.com/9.x/initials/svg?seed=${order.cliente}`}
                            />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          {order.cliente}
                        </div>
                      </TableCell>
                      <TableCell>{order.valor}</TableCell>

                      <TableCell>
                        <Badge
                          variant={
                            order.status === "Concluído"
                              ? "default"
                              : order.status === "Pendente"
                              ? "secondary"
                              : "destructive"
                          }
                          className="text-xs font-medium"
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}