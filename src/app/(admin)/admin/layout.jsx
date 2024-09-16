import NavAside from "@/components/admin/nav-aside";

export default function RootLayout({ children }) {
  return (
    <div className="relative">
      <NavAside />
      <div>{children}</div>
    </div>
  );
}
