// components/UsersList.tsx
"use client";

import { useQuery } from "@tanstack/react-query";

export default function UsersList() {
  type User = {
    id: string | number;
    name: string | null;
    email: string | null;
  };

  type UsersResponse = {
    data: User[];
    count: number;
  };

  type ApiErrorResponse = {
    error?: string;
    message?: string;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users/all");
      if (!res.ok) {
        let message = "Failed to fetch users";

        try {
          const body = (await res.json()) as ApiErrorResponse;
          message = body.error ?? body.message ?? message;
        } catch {
          // Keep default message when error body is not JSON.
        }

        throw new Error(message);
      }
      return (await res.json()) as UsersResponse;
    },
    staleTime: 60_000,
    gcTime: 10 * 60_000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  if (isLoading) {
    return (
      <section className="mx-auto max-w-5xl p-6">
        <div className="rounded-3xl border border-border/60 bg-linear-to-b from-primary/10 via-background/70 to-secondary/10 p-6 shadow-sm">
          <div className="mb-5">
            <div className="h-7 w-48 animate-pulse rounded-lg bg-border/70" />
            <div className="mt-2 h-4 w-72 animate-pulse rounded-lg bg-border/60" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-2xl border border-border/60 bg-background/70"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-5xl p-6">
        <div className="rounded-2xl border border-border/60 bg-background/70 p-5 text-sm text-foreground">
          Error loading users: {(error as Error).message}
        </div>
      </section>
    );
  }

  const users = data?.data ?? [];

  const getInitials = (name: string | null, email: string | null) => {
    const fromName = name?.trim();
    if (fromName) {
      const parts = fromName.split(/\s+/);
      const a = parts[0]?.[0] ?? "U";
      const b = parts[1]?.[0] ?? "";
      return `${a}${b}`.toUpperCase();
    }

    const fromEmail = email?.trim();
    if (fromEmail) return fromEmail.slice(0, 2).toUpperCase();
    return "US";
  };

  return (
    <section className="mx-auto max-w-5xl p-6">
      <div className="rounded-3xl border border-border/60 bg-linear-to-b from-primary/10 via-background/70 to-secondary/10 shadow-sm">
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              All Users
            </h2>
            <p className="mt-1 text-sm text-muted">
              Modern user directory with quick visual scan.
            </p>
          </div>

          {/* Count chip styled with design tokens from globals.css */}
          <div className="inline-flex items-center rounded-xl border border-primary/30 bg-primary/15 px-3 py-2 text-sm font-medium text-foreground">
            {users.length} users
          </div>
        </div>

        {users.length === 0 ? (
          <div className="px-6 pb-6">
            <div className="rounded-2xl border border-border/60 bg-background/60 p-6 text-sm text-muted">
              No users found.
            </div>
          </div>
        ) : (
          <div className="grid gap-3 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <article
                key={user.id}
                className="group rounded-2xl border border-border/60 bg-background/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-sm font-semibold text-primary ring-1 ring-primary/25">
                    {getInitials(user.name, user.email)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-foreground">
                      {user.name || "Unnamed user"}
                    </h3>
                    <p className="truncate text-sm text-muted">
                      {user.email || "No email available"}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}