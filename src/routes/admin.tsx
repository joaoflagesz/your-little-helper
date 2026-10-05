import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin-shell";
import { isAdmin } from "@/lib/admin";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/admin/login") return;
    if (!(await isAdmin())) throw redirect({ to: "/admin/login" });
  },
  component: AdminLayout,
});

function AdminLayout() {
  const path = window.location.pathname;
  if (path === "/admin/login") return <Outlet />;
  return <AdminShell />;
}
