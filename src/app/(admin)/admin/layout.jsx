import { NavAside } from "@/components/admin/nav-aside";

export default function RootLayout({ children }) {
  return (
    <div className="relative">
      <NavAside />
      <div className="pl-0 md:pl-[15rem] pt-[3rem]">{children}</div>
    </div>
  );
}
