import React, { useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';
import Pagination from './Pagination';
import EmptyState from './EmptyState';
import { filterTableRows, sortTableRows } from '../../utils/tableHelpers';

export default function DataTable({
  columns = [],
  data = [],
  searchPlaceholder = 'Search records...',
  searchKeys = [],
  initialPageSize = 10,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try modifying your search filters.',
  onRowClick,
  rowKeyField = 'id',
  caption
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialPageSize);

  const processedRows = useMemo(() => {
    const filtered = filterTableRows(data, searchQuery, searchKeys);
    return sortTableRows(filtered, sortKey, sortDir);
  }, [data, searchQuery, searchKeys, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processedRows.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = processedRows.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="bg-[#242424] rounded-2xl border border-[#383838] overflow-hidden shadow-sm">
      {/* Search Bar Header */}
      <div className="p-4 border-b border-[#333333] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]" />
          <input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3 py-2 text-xs text-[#F5F5F5] placeholder-[#777777] outline-none focus:border-[#C9A227]"
          />
        </div>
        <span className="text-[11px] text-[#888888] font-medium">
          Showing <b className="text-[#F5F5F5]">{processedRows.length}</b> entries
        </span>
      </div>

      {/* Table Body */}
      {processedRows.length === 0 ? (
        <div className="p-4">
          <EmptyState icon="search" title={emptyTitle} description={emptyDescription} />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            {caption && <caption className="sr-only">{caption}</caption>}
            <thead className="bg-[#1C1C1C] text-[#888888] uppercase text-[10px] tracking-wider border-b border-[#333333]">
              <tr>
                {columns.map((col) => {
                  const isSorted = sortKey === col.key;
                  return (
                    <th key={col.key} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      {col.sortable !== false ? (
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1 hover:text-[#D4AF37] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                        >
                          <span>{col.label}</span>
                          {isSorted ? (
                            sortDir === 'asc' ? <ArrowUp size={12} className="text-[#D4AF37]" /> : <ArrowDown size={12} className="text-[#D4AF37]" />
                          ) : (
                            <ArrowUpDown size={11} className="opacity-50" />
                          )}
                        </button>
                      ) : (
                        <span>{col.label}</span>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E]">
              {paginatedRows.map((row, idx) => (
                <tr
                  key={row[rowKeyField] || idx}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition ${
                    onRowClick ? 'cursor-pointer hover:bg-[#2B2B2B]' : 'hover:bg-[#1E1E1E]'
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-[#E5E5E5] whitespace-nowrap">
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="px-4 border-t border-[#333333]">
        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={processedRows.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(size) => {
            setItemsPerPage(size);
            setCurrentPage(1);
          }}
        />
      </div>
    </div>
  );
}
