import {
  IconDevicesCog,
  IconPackage,
  IconBoxSeam,
  IconTruckDelivery,
  IconClipboardList,
  IconCamera,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconSettings,
  IconSearch,
  IconDatabase,
  IconReport,
  IconUsers,
  IconSitemap,
  IconTools,
  IconBox,
  IconFunctionFilled,
  IconSpeedboat,
} from "@tabler/icons-react";

import { NavDocuments } from "@/components/navDocuments";
import { NavMain } from "@/components/navMain";
import { NavSecondary } from "@/components/navSecundary";
import { NavUser } from "@/components/navUser";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Separator } from "@radix-ui/react-separator";
import { Link } from "react-router-dom";
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Equipamentos",
      url: "/equipments",
      icon: IconDevicesCog,
    },
    {
      title: "Produtos",
      url: "/products",
      icon: IconPackage,
    },
    {
      title: "Embalagens",
      url: "/package",
      icon: IconBoxSeam,
    },
    {
      title: "Pedidos",
      url: "/",
      icon: IconClipboardList,
    },
  ],

  navClouds: [
    {
      title: "Capture",
      icon: IconCamera,
      isActive: true,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
    {
      title: "Proposal",
      icon: IconFileDescription,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
    {
      title: "Prompts",
      icon: IconFileAi,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
  ],


  documents: [
    {
      name: "Data Library",
      url: "/data",
      icon: IconDatabase,
    },
    {
      name: "Reports",
      url: "#",
      icon: IconReport,
    },
  ],
};
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props} className="">
      <SidebarHeader className="">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5 flex gap-6 h-12 items-center justify-start"
            >
              <Link to="/app">
                <div className="flex gap-1 items-center">
                  <img src="/logo.png" alt="" className="h-7 w-7" />

                  <div className="flex flex-col leading-none -space-y-4 ">
                    <span className="text-2xl font-semibold">river</span>
                    <span className="text-2xl font-semibold">express</span>
                  </div>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
