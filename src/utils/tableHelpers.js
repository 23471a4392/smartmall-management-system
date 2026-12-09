/**
 * Pure table sorting and filtering helpers shared by DataTable and dashboard reports.
 */

export function filterTableRows(rows = [], query = '', searchKeys = []) {
  if (!Array.isArray(rows)) return [];
  const trimmed = String(query || '').trim().toLowerCase();
  if (!trimmed) return rows;

  return rows.filter((row) => {
    if (!row || typeof row !== 'object') return false;
    const keys = Array.isArray(searchKeys) && searchKeys.length > 0 ? searchKeys : Object.keys(row);
    return keys.some((k) => {
      const val = row[k];
      return val !== null && val !== undefined && String(val).toLowerCase().includes(trimmed);
    });
  });
}

export function sortTableRows(rows = [], sortKey = null, sortDir = 'asc') {
  if (!Array.isArray(rows)) return [];
  if (!sortKey) return rows;

  const multiplier = sortDir === 'desc' ? -1 : 1;
  return [...rows].sort((a, b) => {
    const valA = a?.[sortKey];
    const valB = b?.[sortKey];
    if (valA === valB) return 0;
    if (valA === null || valA === undefined) return 1;
    if (valB === null || valB === undefined) return -1;

    if (typeof valA === 'number' && typeof valB === 'number') {
      return (valA - valB) * multiplier;
    }
    return String(valA).localeCompare(String(valB), undefined, { numeric: true }) * multiplier;
  });
}
