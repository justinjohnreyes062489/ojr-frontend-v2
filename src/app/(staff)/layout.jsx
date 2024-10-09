"use client";
import { NavAside } from "@/components/admin/nav-aside";
import { Roles } from "@/enums/roles";
import TokenService from "@/services/token.service";
import useAuthStore from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootLayout({ children }) {
  const router = useRouter();
  const { token, decodedToken, getDecodedToken, setToken, removeToken } =
    useAuthStore();

  useEffect(() => {
    if (getDecodedToken()?.role !== Roles.STAFF) {
      router.push("/login");
      TokenService.removeUser();
    }
  }, []);

  return <>{children}</>;
}
