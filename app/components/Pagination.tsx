"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Props = {
  api: string;
  limit?: number;
};

type PageMeta = {
  totalPages: number;
  page: number;
  limit: number;
  total: number;
};

type PageResult<T> = {
  data: T[];
  meta: PageMeta;
};

type ItemLike = {
  id: string | number;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

export default function PaginationList({ api, limit = 10 }: Props) {
  const [data, setData] = useState<ItemLike[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    const signal = controller.signal;

    try {
      const url = new URL(api, window.location.origin);
      url.searchParams.set("page", String(page));
      url.searchParams.set("limit", String(limit));

      const res = await fetch(url.toString(), { signal });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      const result = (await res.json()) as PageResult<ItemLike>;

      setData(result.data ?? []);
      setTotalPages(result.meta?.totalPages ?? 1);
      setTotal(result.meta?.total ?? 0);

      // If the server returns fewer pages than our current selection,
      // bring the page back into a valid range.
      setPage((p) => {
        const max = result.meta?.totalPages ?? 1;
        return Math.min(Math.max(1, p), max);
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      console.error("Error fetching data", err);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [api, limit, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const paginationItems = useMemo(() => {
    const total = totalPages || 1;
    const current = page;

    const items: Array<number | "ellipsis"> = [];
    const push = (v: number | "ellipsis") => {
      if (items.length === 0 || items[items.length - 1] !== v) items.push(v);
    };

    // Always show first page
    push(1);

    // Range around current page
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    if (start > 2) push("ellipsis");
    for (let p = start; p <= end; p++) push(p);
    if (end < total - 1) push("ellipsis");

    // Always show last page (if it's different from first)
    if (total > 1) push(total);

    return items;
  }, [page, totalPages]);

  const formatInitials = (item: ItemLike) => {
    const raw = item.name?.trim() || item.email?.trim() || String(item.id);
    const first = raw[0] ?? "U";
    const second = raw.includes(" ") ? raw.split(/\s+/)[1]?.[0] : raw.includes("@") ? raw.split("@")[0]?.[1] : undefined;
    return String(first).toUpperCase() + (second ? String(second).toUpperCase() : "");
  };

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="rounded-3xl border border-border/60 bg-linear-to-b from-primary/10 via-background/70 to-secondary/10 shadow-sm">
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Data List
            </h2>
            <p className="mt-1 text-sm text-muted">
              {loading ? "Loading..." : `${total} total results`} • Page {page} of{" "}
              {totalPages}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(1)}
              disabled={page === 1 || loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/40 px-3 py-2 text-sm text-foreground/90 shadow-sm transition hover:bg-primary/10 hover:border-primary/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              First
            </button>

            <button
              type="button"
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1 || loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/40 px-3 py-2 text-sm text-foreground/90 shadow-sm transition hover:bg-primary/10 hover:border-primary/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Prev
            </button>

            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              disabled={page === totalPages || loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/40 px-3 py-2 text-sm text-foreground/90 shadow-sm transition hover:bg-primary/10 hover:border-primary/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>

            <button
              type="button"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages || loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/40 px-3 py-2 text-sm text-foreground/90 shadow-sm transition hover:bg-primary/10 hover:border-primary/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Last
            </button>
          </div>
        </div>

        <div className="px-6 pb-6">
          {error ? (
            <div className="rounded-2xl border border-border/60 bg-background/60 p-4 text-sm text-foreground">
              {error}
            </div>
          ) : loading && data.length === 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: limit }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-24 animate-pulse rounded-2xl border border-border/50 bg-background/60"
                />
              ))}
            </div>
          ) : data.length === 0 ? (
            <div className="rounded-2xl border border-border/60 bg-background/60 p-6 text-sm text-muted">
              No results found.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/55 p-4 shadow-sm transition hover:border-primary/30 hover:bg-primary/5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                    <span className="text-sm font-semibold">
                      {formatInitials(item)}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.name || "Untitled"}
                      </p>
                      <span className="rounded-lg border border-border/60 bg-background/40 px-2 py-0.5 text-xs text-muted">
                        #{item.id}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">
                      {item.email || "No email"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination row */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted">
              Showing{" "}
              {total === 0
                ? 0
                : (page - 1) * limit + 1}{" "}
              -{" "}
              {total === 0 ? 0 : Math.min(page * limit, total)} of {total}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {paginationItems.map((v, idx) => {
                if (v === "ellipsis") {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      className="select-none px-2 text-sm text-muted"
                    >
                      …
                    </span>
                  );
                }

                const p = v;
                const isActive = p === page;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    aria-current={isActive ? "page" : undefined}
                    disabled={loading}
                    className={
                      "inline-flex min-w-10 items-center justify-center rounded-xl border px-3 py-2 text-sm shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 " +
                      (isActive
                        ? "border-primary/40 bg-primary/15 text-foreground"
                        : "border-border/70 bg-background/40 text-foreground/90 hover:bg-primary/10 hover:border-primary/30")
                    }
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}