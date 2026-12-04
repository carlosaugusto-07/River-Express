import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Boxes,
  ClipboardList,
  Package,
  Users,
  Settings,
  Wrench,
  PanelLeft,
  Search,
} from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { useState } from "react";

export function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const lastSegment = pathname.split("/").filter(Boolean).pop() || "";

  const ROUTES: Record<string, string> = {
    "": "Início",
    dashboard: "Dashboard",
    equipments: "Equipamentos",
    package: "Embalagens",
    orders: "Pedidos",
    clients: "Clientes",
    products: "Produtos",
    settings: "Configurações",
    account: "Conta",
  };

  const pageName = ROUTES[lastSegment] || "Início";

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-all">
      <div className="flex w-full items-center gap-4 px-4 lg:px-6">

        
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className=" h-4" />

        <h1 className="text-base font-medium text-sm lg:mr-4">{pageName}</h1>

        <div className="hidden md:flex md:w-full">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <button className="w-full flex items-center gap-2 py-1.5 pl-3 text-xs  rounded-md border hover:bg-muted transition">
                <Search className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground text-xs">Buscar funcionalidades...</span>
              </button>
            </PopoverTrigger>

            <PopoverContent className="p-0 lg:w-204">
              <Command>
                <CommandInput placeholder="Buscar..." />
                <CommandList>
                  <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>

                  <CommandGroup heading="Navegação Rápida">
                    <CommandItem
                      onSelect={() => {
                        navigate("/dashboard");
                        setOpen(false);
                      }}
                    >
                      <PanelLeft className="mr-2 h-4 w-4 text-xs font-medium" />
                      Dashboard
                    </CommandItem>

                    <CommandItem
                      onSelect={() => {
                        navigate("/equipments");
                        setOpen(false);
                      }}
                    >
                      <Wrench className="mr-2 h-4 w-4 text-xs font-medium" />
                      Equipamentos
                    </CommandItem>

                    <CommandItem
                      onSelect={() => {
                        navigate("/orders");
                        setOpen(false);
                      }}
                    >
                      <ClipboardList className="mr-2 h-4 w-4 text-xs font-medium" />
                      Pedidos
                    </CommandItem>
                  </CommandGroup>

                  <CommandSeparator />

                  <CommandGroup heading="Gestão">
                    <CommandItem
                      onSelect={() => {
                        navigate("/clients");
                        setOpen(false);
                      }}
                    >
                      <Users className="mr-2 h-4 w-4 text-xs font-medium" />
                      Clientes
                    </CommandItem>

                    <CommandItem
                      onSelect={() => {
                        navigate("/products");
                        setOpen(false);
                      }}
                    >
                      <Package className="mr-2 h-4 w-4 text-xs font-medium" />
                      Produtos
                    </CommandItem>

                    <CommandItem
                      onSelect={() => {
                        navigate("/inventory");
                        setOpen(false);
                      }}
                    >
                      <Boxes className="mr-2 h-4 w-4 text-xs font-medium" />
                      Estoque
                    </CommandItem>
                  </CommandGroup>

                  <CommandSeparator />

                  <CommandGroup heading="Configurações">
                    <CommandItem
                      onSelect={() => {
                        navigate("/settings");
                        setOpen(false);
                      }}
                    >
                      <Settings className="mr-2 h-4 w-4 text-xs font-medium" />
                      Configurações 
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
