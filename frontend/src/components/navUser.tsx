import { useEffect, useState } from "react";
import {
  IconUserCircle,
  IconLogout,
  IconDotsVertical,
  IconLock,
} from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  getLocalUserProfile,
  type UserProfileData,
} from "@/services/userService";
import { setCookie } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* PERFIL PADRÃO SEGURO (NÃO INVENTA ROLE)                              */
/* ------------------------------------------------------------------ */
const DEFAULT_USER: UserProfileData = {
  name: "",
  email: "",
  role: "USER",
  phone: "",
  department: "",
  memberSince: "",
};

/* ------------------------------------------------------------------ */

const deleteCookie = (name: string) => {
  setCookie(name, "", -1);
};

/* ------------------------------------------------------------------ */

export function NavUser() {
  const { isMobile } = useSidebar();
  const navigate = useNavigate();

  const [userProfile, setUserProfile] =
    useState<UserProfileData>(DEFAULT_USER);
  const [isLoading, setIsLoading] = useState(true);

  /* -------------------- LOAD PROFILE -------------------- */
  useEffect(() => {
    try {
      const profile = getLocalUserProfile();

      // 🛡️ normalização defensiva
      setUserProfile({
        ...DEFAULT_USER,
        ...profile,
        role: profile.role === "ADMIN" ? "ADMIN" : "USER",
      });
    } catch (err) {
      console.error("Erro ao carregar perfil:", err);
      setUserProfile(DEFAULT_USER);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /* -------------------- LOGOUT -------------------- */
  const handleLogout = () => {
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    deleteCookie("userName");
    deleteCookie("userEmail");
    deleteCookie("userRole");

    setUserProfile(DEFAULT_USER);
    navigate("/");
  };

  /* -------------------- DERIVED STATE -------------------- */
  const isAdmin = userProfile.role === "ADMIN";

  const nameDisplay =
    userProfile.name?.trim() || "Usuário";

  const emailDisplay =
    userProfile.email?.trim() || "—";

  const avatarUrl = `https://api.dicebear.com/9.x/initials/svg?seed=${emailDisplay}`;

  const avatarFallback = nameDisplay
    .substring(0, 2)
    .toUpperCase();

  /* -------------------- RENDER -------------------- */
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              disabled={isLoading}
              className="data-[state=open]:bg-sidebar-accent"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback>{avatarFallback}</AvatarFallback>
              </Avatar>

              <div className="grid flex-1 text-left text-sm">
                <span className="truncate font-medium">
                  {nameDisplay}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {emailDisplay}
                </span>
              </div>

              <IconDotsVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="font-normal">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={avatarUrl} />
                  <AvatarFallback>{avatarFallback}</AvatarFallback>
                </Avatar>

                <div className="grid flex-1 text-left text-sm">
                  <span className="font-medium truncate">
                    {nameDisplay}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {emailDisplay}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link
                  to="/app/account"
                  className="flex items-center"
                >
                  <IconUserCircle className="mr-2 h-4 w-4" />
                  Minha Conta ({userProfile.role})
                </Link>
              </DropdownMenuItem>

              {isAdmin && (
                <DropdownMenuItem asChild>
                  <Link
                    to="/app/admin/users"
                    className="flex items-center"
                  >
                    <IconLock className="mr-2 h-4 w-4" />
                    Gestão de Usuários
                  </Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={handleLogout}>
              <IconLogout className="mr-2 h-4 w-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
