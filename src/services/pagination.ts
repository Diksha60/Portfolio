import type { Paginated } from "@/types";

export function pageParams(page: number | undefined, pageSize = 20) {
  const p = Number.isFinite(page) && page && page > 0 ? Math.floor(page) : 1;
  const size = Math.min(100, Math.max(1, pageSize));
  return { page: p, pageSize: size, skip: (p - 1) * size };
}

export function paginate<T>(items: T[], total: number, page: number, pageSize: number): Paginated<T> {
  return { items, page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}
