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
    if (getDecodedToken()?.role !== Roles.ADMIN) {
      router.push("/login");
      TokenService.removeUser();
    }
  }, []);

  return (
    <div className="relative">
      <NavAside />
      <div className="pl-0 md:pl-[20rem] pt-[2rem]">{children}</div>
    </div>
  );
}
