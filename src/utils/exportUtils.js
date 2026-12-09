/**
 * Export serialization and browser download utilities with CSV formula-injection protection.
 */

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

/**
 * Escapes and neutralizes a single CSV cell against spreadsheet formula injection.
 */
export function sanitizeCSVCell(value) {
  if (value === null || value === undefined) return '';
  let cell = typeof value === 'object' ? JSON.stringify(value) : String(value);

  if (FORMULA_PREFIX_RE.test(cell)) {
    cell = `'${cell}`;
  }

  cell = cell.replace(/"/g, '""');
  if (/[",\n\r]/.test(cell)) {
    cell = `"${cell}"`;
  }
  return cell;
}

/**
 * Serializes an array of row objects into an RFC-4180 compliant CSV string.
 */
export function serializeCSV(rows, columns = null) {
  if (!Array.isArray(rows) || rows.length === 0) return '';
  const keys = Array.isArray(columns) && columns.length > 0 ? columns : Object.keys(rows[0]);
  if (keys.length === 0) return '';

  const headerLine = keys.map(sanitizeCSVCell).join(',');
  const dataLines = rows.map(row =>
    keys.map(k => sanitizeCSVCell(row ? row[k] : '')).join(',')
  );

  return [headerLine, ...dataLines].join('\n');
}

/**
 * Serializes arbitrary data into formatted JSON text.
 */
export function serializeJSON(data) {
  return JSON.stringify(data ?? null, null, 2);
}

/**
 * Triggers a client-side CSV file download with formula-injection protection.
 */
export function exportToCSV(filename, rows, columns = null) {
  const csvContent = serializeCSV(rows, columns);
  if (!csvContent || typeof document === 'undefined') return false;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  }
  return false;
}

/**
 * Triggers a client-side JSON file download.
 */
export function exportToJSON(filename, data) {
  if (typeof document === 'undefined') return false;
  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(serializeJSON(data))}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `${filename}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  return true;
}
