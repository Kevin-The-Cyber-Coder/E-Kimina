import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  Bell,
  Settings,
  Building2,
  Users,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNotifications } from "@/hooks/useNotifications";

interface MobileBottomNavProps {
  role: "super-admin" | "admin" | "member";
}

export function MobileBottomNav({ role }: MobileBottomNavProps) {
  const location = useLocation();
  const { t } = useTranslation();
  const { counts } = useNotifications();

  const adminItems = [
    { icon: LayoutDashboard, label: t("dashboard.title"), href: "/dashboard" },
    { icon: Users, label: t("dashboard.members"), href: "/dashboard/members" },
    { icon: Wallet, label: t("dashboard.contributions"), href: "/dashboard/contributions" },
    { icon: Bell, label: t("dashboard.announcements"), href: "/dashboard/announcements", badge: counts.announcements },
    { icon: Settings, label: t("dashboard.settings"), href: "/dashboard/settings" },
  ];

  const memberItems = [
    { icon: LayoutDashboard, label: t("dashboard.myDashboard"), href: "/member" },
    { icon: Wallet, label: t("dashboard.myContributions"), href: "/member/contributions" },
    { icon: TrendingUp, label: t("dashboard.myLoans"), href: "/member/loans" },
    { icon: Bell, label: t("dashboard.announcements"), href: "/member/announcements", badge: counts.announcements },
    { icon: Settings, label: t("dashboard.settings"), href: "/member/settings" },
  ];

  const superAdminItems = [
    { icon: LayoutDashboard, label: t("dashboard.overview"), href: "/super-admin" },
    { icon: Building2, label: t("dashboard.allGroups"), href: "/super-admin/groups" },
    { icon: ShieldCheck, label: "Approvals", href: "/super-admin/approvals", badge: counts.approvals },
    { icon: Bell, label: t("dashboard.announcements"), href: "/super-admin/announcements", badge: counts.announcements },
    { icon: Settings, label: t("dashboard.settings"), href: "/super-admin/settings" },
  ];

  const items = role === "super-admin" ? superAdminItems : role === "admin" ? adminItems : memberItems;

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom navigation"
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const isActive =
            location.pathname === item.href ||
            (item.href !== "/dashboard" && item.href !== "/member" && item.href !== "/super-admin" && location.pathname.startsWith(item.href));
          const badge = (item as any).badge as number | undefined;
          return (
            <li key={item.href}>
              <Link
                to={item.href}
                className={`relative flex flex-col items-center justify-center gap-1 py-2 px-1 min-h-[56px] touch-manipulation transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground active:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium leading-none truncate max-w-full">{item.label}</span>
                {badge && badge > 0 ? (
                  <span className="absolute top-1 right-[calc(50%-18px)] min-w-[16px] h-4 flex items-center justify-center rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold px-1">
                    {badge > 9 ? "9+" : badge}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
