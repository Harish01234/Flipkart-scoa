"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Tooltip } from "../popup/Tooltip";
import type { AdminNavItem, AdminNavSection } from "./adminNav";
import { adminNavSections } from "./adminNav";

type AdminSideBarProps = {
  /**
   * Controlled collapsed state (desktop).
   */
  collapsed?: boolean;
  /**
   * Uncontrolled initial collapsed state (desktop).
   */
  defaultCollapsed?: boolean;
  /**
   * Called when collapsed state changes (desktop).
   */
  onCollapsedChange?: (collapsed: boolean) => void;
  /**
   * Optional extra className applied to the desktop sidebar container.
   */
  className?: string;
  /**
   * Sidebar title shown in the header.
   */
  title?: string;
  /**
   * Whether the global top navbar is present (affects sticky offsets).
   */
  hasNavbar?: boolean;
};

function isActivePath(
  pathname: string,
  href: string,
  match: AdminNavItem["match"] = "exact",
) {
  if (match === "exact") return pathname === href;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function IconButton({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={[
        "inline-flex h-9 w-9 items-center justify-center rounded-xl",
        "border border-border bg-background/60 text-muted shadow-sm shadow-black/5",
        "transition-colors hover:bg-border/30 hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M15 18 9 12l6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m9 18 6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NavItem = React.memo(function NavItem({
  item,
  pathname,
  collapsed,
  onNavigate,
}: {
  item: AdminNavItem;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const active = isActivePath(pathname, item.href, item.match);
  const Icon = item.icon;

  const link = (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={[
        "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm",
        "transition-colors",
        active
          ? "bg-border/30 text-foreground"
          : "text-muted hover:bg-border/30 hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        collapsed ? "justify-center" : "",
      ].join(" ")}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span
        className={[
          "min-w-0 flex-1 truncate",
          collapsed ? "sr-only" : "",
        ].join(" ")}
      >
        {item.label}
      </span>
    </Link>
  );

  if (!collapsed) return link;

  return (
    <Tooltip content={item.label}>
      <span className="block">{link}</span>
    </Tooltip>
  );
});

const NavSection = React.memo(function NavSection({
  section,
  pathname,
  collapsed,
  onNavigate,
}: {
  section: AdminNavSection;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <section aria-label={section.label} className="mt-5 first:mt-0">
      <h2 className={collapsed ? "sr-only" : "px-3 text-xs font-medium text-muted"}>
        {section.label}
      </h2>
      <ul className="mt-2 space-y-1" role="list">
        {section.items.map((item) => (
          <li key={item.key}>
            <NavItem
              item={item}
              pathname={pathname}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          </li>
        ))}
      </ul>
    </section>
  );
});

function SideBarSurface({
  collapsed,
  pathname,
  title,
  onToggleCollapsed,
  footer,
  onNavigate,
}: {
  collapsed: boolean;
  pathname: string;
  title: string;
  onToggleCollapsed: () => void;
  footer?: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 px-3 py-3">
        <div className={collapsed ? "sr-only" : "min-w-0"}>
          <p className="truncate text-sm font-semibold tracking-tight">{title}</p>
          <p className="truncate text-xs text-muted">Manage & monitor</p>
        </div>

        <Tooltip content={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
          <span className="inline-flex">
            <IconButton
              label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={onToggleCollapsed}
            >
              {collapsed ? (
                <ChevronRightIcon className="h-5 w-5" />
              ) : (
                <ChevronLeftIcon className="h-5 w-5" />
              )}
            </IconButton>
          </span>
        </Tooltip>
      </div>

      <div className="px-3">
        <div className="h-px bg-border" />
      </div>

      <nav
        aria-label="Admin navigation"
        className="flex-1 overflow-y-auto px-3 py-4"
      >
        {adminNavSections.map((section) => (
          <NavSection
            key={section.key}
            section={section}
            pathname={pathname}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      {footer ? <div className="px-3 pb-3">{footer}</div> : null}
    </div>
  );
}

export default function AdminSideBar({
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  className = "",
  title = "Admin",
  hasNavbar = true,
}: AdminSideBarProps) {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const [collapsedUncontrolled, setCollapsedUncontrolled] =
    React.useState(defaultCollapsed);

  const collapsed = collapsedProp ?? collapsedUncontrolled;

  const setCollapsed = React.useCallback(
    (next: boolean) => {
      onCollapsedChange?.(next);
      if (collapsedProp === undefined) setCollapsedUncontrolled(next);
    },
    [collapsedProp, onCollapsedChange],
  );

  const toggleCollapsed = React.useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  const desktopWidthClass = collapsed ? "w-[72px]" : "w-[280px]";
  const desktopTopClass = hasNavbar ? "md:top-16" : "md:top-0";
  const desktopHeightClass = hasNavbar ? "md:h-[calc(100vh-4rem)]" : "md:h-dvh";

  const footer = React.useMemo(() => {
    return (
      <div className={collapsed ? "flex justify-center" : ""}>
        <Link
          href="/"
          className={[
            "flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3 py-2 text-sm",
            "text-muted transition-colors hover:bg-border/30 hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            collapsed ? "justify-center px-2" : "",
          ].join(" ")}
        >
          <span
            className={[
              "grid h-8 w-8 place-items-center rounded-xl bg-linear-to-br from-primary/25 via-secondary/10 to-background",
              "border border-border text-foreground",
            ].join(" ")}
            aria-hidden="true"
          >
            A
          </span>
          <span className={collapsed ? "sr-only" : "min-w-0 flex-1 truncate"}>
            Back to site
          </span>
        </Link>
      </div>
    );
  }, [collapsed]);

  return (
    <>
      {/* Mobile: trigger + drawer */}
      <div className="md:hidden">
        <IconButton
          label="Open admin navigation"
          onClick={() => setMobileOpen(true)}
          className=""
        >
          <MenuIcon className="h-5 w-5" />
        </IconButton>

        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />
            <Dialog.Content className="fixed left-0 top-0 z-50 h-dvh w-[86vw] max-w-[320px] border-r border-border bg-background shadow-xl">
              <SideBarSurface
                collapsed={false}
                pathname={pathname}
                title={title}
                onToggleCollapsed={() => setMobileOpen(false)}
                footer={footer}
                onNavigate={() => setMobileOpen(false)}
              />
              <Dialog.Close className="sr-only">Close</Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {/* Desktop: fixed/sticky sidebar */}
      <aside
        className={[
          "hidden md:flex",
          "md:sticky",
          desktopTopClass,
          desktopHeightClass,
          desktopWidthClass,
          "shrink-0",
          "border-r border-border bg-background/70 backdrop-blur",
          "transition-[width] duration-200 ease-out",
          className,
        ].join(" ")}
      >
        <div className="w-full">
          <SideBarSurface
            collapsed={collapsed}
            pathname={pathname}
            title={title}
            onToggleCollapsed={toggleCollapsed}
            footer={footer}
          />
        </div>
      </aside>
    </>
  );
}