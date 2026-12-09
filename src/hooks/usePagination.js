import { useMemo, useState } from 'react';
import { computePaginationMeta, slicePageItems } from '../utils/paginationMath';

/**
 * Reusable stateful pagination hook backed by pure paginationMath helpers.
 */
export function usePagination(items = [], initialPageSize = 10) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const meta = useMemo(
    () => computePaginationMeta(items.length, currentPage, pageSize),
    [items.length, currentPage, pageSize]
  );

  const pageItems = useMemo(
    () => slicePageItems(items, meta.currentPage, meta.pageSize),
    [items, meta.currentPage, meta.pageSize]
  );

  const changePageSize = (nextSize) => {
    setPageSize(Math.max(1, Number(nextSize) || 10));
    setCurrentPage(1);
  };

  return {
    ...meta,
    pageItems,
    setCurrentPage,
    setPageSize: changePageSize,
    nextPage: () => setCurrentPage((p) => Math.min(meta.totalPages, p + 1)),
    prevPage: () => setCurrentPage((p) => Math.max(1, p - 1))
  };
}
