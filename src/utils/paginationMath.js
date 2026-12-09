/**
 * Pure pagination index and slice calculation helpers.
 */

export function computePaginationMeta(totalItems = 0, currentPage = 1, pageSize = 10) {
  const safeTotal = Math.max(0, Number(totalItems) || 0);
  const safeSize = Math.max(1, Number(pageSize) || 10);
  const totalPages = Math.max(1, Math.ceil(safeTotal / safeSize));
  const safePage = Math.min(Math.max(1, Number(currentPage) || 1), totalPages);
  const startIndex = (safePage - 1) * safeSize;
  const endIndex = Math.min(startIndex + safeSize, safeTotal);

  return {
    totalItems: safeTotal,
    pageSize: safeSize,
    totalPages,
    currentPage: safePage,
    startIndex,
    endIndex,
    hasPrevious: safePage > 1,
    hasNext: safePage < totalPages
  };
}

export function slicePageItems(items = [], currentPage = 1, pageSize = 10) {
  if (!Array.isArray(items)) return [];
  const meta = computePaginationMeta(items.length, currentPage, pageSize);
  return items.slice(meta.startIndex, meta.endIndex);
}
