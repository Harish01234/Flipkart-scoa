"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Tooltip } from "../popup/Tooltip";
import { adminNavSections } from "./adminNav";

/* ================= SAFE MOUNT HOOK ================= */
function useMounted() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted;
}

/* ================= ICON BUTTON ================= */
function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="
        h-9 w-9 flex items-center justify-center rounded-xl
        border border-border bg-background text-muted
        transition-all duration-200
        hover:bg-secondary/10 hover:text-secondary
      "
    >
      {children}
    </button>
  );
}

/* ================= ICONS ================= */
const MenuIcon = (props: any) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const ChevronLeftIcon = (props: any) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M15 18 9 12l6-6" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const ChevronRightIcon = (props: any) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/* ================= NAV ITEM ================= */
function NavItem({
  item,
  pathname,
  collapsed,
  onNavigate,
}: any) {
  const active =
    pathname === item.href || pathname.startsWith(item.href + "/");
  const Icon = item.icon;

  const link = (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`
        relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm
        transition-all duration-200

        ${
          active
            ? "bg-primary/10 text-primary"
            : "text-muted hover:bg-secondary/10 hover:text-secondary"
        }

        ${collapsed ? "justify-center" : ""}
      `}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 bg-primary rounded-r" />
      )}

      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </Link>
  );

  return collapsed ? (
    <Tooltip content={item.label}>
      <span>{link}</span>
    </Tooltip>
  ) : (
    link
  );
}

/* ================= SIDEBAR ================= */
export default function AdminSideBar() {
  const mounted = useMounted();
  const pathname = usePathname();

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  /* 🚀 FIX: prevent hydration mismatch */
  if (!mounted) {
    return (
      <div className="hidden md:block w-[260px] h-screen border-r border-border bg-background" />
    );
  }

  const footer = (
    <Link
      href="/"
      className="
        flex items-center gap-3 rounded-xl px-3 py-2
        bg-accent/10 border border-accent/30
        text-accent transition-all
        hover:bg-accent hover:text-black
      "
    >
      <span className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center text-black font-bold">
        A
      </span>
      {!collapsed && "Back to site"}
    </Link>
  );

  return (
    <>
      {/* MOBILE */}
      <div className="md:hidden">
        <IconButton label="menu" onClick={() => setMobileOpen(true)}>
          <MenuIcon className="h-5 w-5" />
        </IconButton>

        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
          <Dialog.Content className="fixed left-0 top-0 z-50 h-full w-[85%] max-w-[300px] bg-background border-r border-border">
            <SideBarContent
              pathname={pathname}
              collapsed={false}
              toggle={() => setMobileOpen(false)}
              footer={footer}
            />
          </Dialog.Content>
        </Dialog.Root>
      </div>

      {/* DESKTOP */}
      <aside
        className={`
          hidden md:flex flex-col
          ${collapsed ? "w-[72px]" : "w-[260px]"}
          h-screen sticky top-0
          border-r border-border bg-background
          transition-all duration-200
        `}
      >
        <SideBarContent
          pathname={pathname}
          collapsed={collapsed}
          toggle={() => setCollapsed(!collapsed)}
          footer={footer}
        />
      </aside>
    </>
  );
}

/* ================= CONTENT ================= */
function SideBarContent({
  pathname,
  collapsed,
  toggle,
  footer,
}: any) {
  return (
    <div className="flex h-full flex-col">

      {/* HEADER */}
      <div className="flex items-center justify-between px-3 py-4">
        {!collapsed && (
          <div>
            <p className="font-semibold">Admin Panel</p>
            <p className="text-xs text-muted">Manage system</p>
          </div>
        )}

        <IconButton label="toggle" onClick={toggle}>
          {collapsed ? (
            <ChevronRightIcon className="h-5 w-5" />
          ) : (
            <ChevronLeftIcon className="h-5 w-5" />
          )}
        </IconButton>
      </div>

      <div className="h-px bg-border mx-3" />

      {/* NAV */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        {adminNavSections.map((section: any) => (
          <div key={section.key} className="mt-5 first:mt-0">
            {!collapsed && (
              <p className="text-xs text-muted px-3 mb-2 uppercase">
                {section.label}
              </p>
            )}

            <div className="space-y-1">
              {section.items.map((item: any) => (
                <NavItem
                  key={item.key}
                  item={item}
                  pathname={pathname}
                  collapsed={collapsed}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="px-3 pb-4">{footer}</div>
    </div>
  );
}