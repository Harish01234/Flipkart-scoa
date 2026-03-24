"use client";

import * as React from "react";

export type AdminNavMatch = "exact" | "prefix";

export type AdminNavItem = Readonly<{
  key: string;
  label: string;
  href: string;
  match?: AdminNavMatch;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}>;

export type AdminNavSection = Readonly<{
  key: string;
  label: string;
  items: readonly AdminNavItem[];
}>;

function iconBaseProps(props: React.SVGProps<SVGSVGElement>) {
  const { className, ...rest } = props;
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className: className ?? "h-5 w-5",
    ...rest,
  };
}

export function DashboardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBaseProps(props)}>
      <path
        d="M3 13a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M13 19a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M13 7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M3 19a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBaseProps(props)}>
      <path
        d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 21a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 8a3 3 0 0 1 0 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 21a6.5 6.5 0 0 0-3-5.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBaseProps(props)}>
      <path
        d="M12 3 20 7v6c0 5-3.4 9-8 10-4.6-1-8-5-8-10V7l8-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.5 11 14l3.5-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SettingsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBaseProps(props)}>
      <path
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M19.4 15a7.9 7.9 0 0 0 .1-6l2-1.2-2-3.4-2.3.7a8.2 8.2 0 0 0-5.1-2.1L11.5 1h-3L8 3a8.2 8.2 0 0 0-5.1 2.1l-2.3-.7-2 3.4L.6 9a7.9 7.9 0 0 0 .1 6L-1.4 16.2l2 3.4 2.3-.7A8.2 8.2 0 0 0 8 21l.5 2h3l.6-2a8.2 8.2 0 0 0 5.1-2.1l2.3.7 2-3.4L19.4 15Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LogsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBaseProps(props)}>
      <path
        d="M8 6h13M8 12h13M8 18h13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3 6h.01M3 12h.01M3 18h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const adminNavSections: readonly AdminNavSection[] = [
  {
    key: "overview",
    label: "Overview",
    items: [
      {
        key: "dashboard",
        label: "Dashboard",
        href: "/dashboard",
        match: "exact",
        icon: DashboardIcon,
      },
      {
        key: "admin",
        label: "Admin",
        href: "/admin",
        match: "exact",
        icon: ShieldIcon,
      },
    ],
  },
  {
    key: "management",
    label: "Management",
    items: [
      {
        key: "users",
        label: "Users",
        href: "/admin/users",
        match: "prefix",
        icon: UsersIcon,
      },
      {
        key: "audit",
        label: "Audit logs",
        href: "/admin/audit",
        match: "prefix",
        icon: LogsIcon,
      },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    items: [
      {
        key: "settings",
        label: "Settings",
        href: "/admin/settings",
        match: "prefix",
        icon: SettingsIcon,
      },
    ],
  },
] as const;

