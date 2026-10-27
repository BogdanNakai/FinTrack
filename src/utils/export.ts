export const downloadFile = (
  filename: string,
  content: string,
  mimeType: string,
): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

const escapeCsvValue = (value: string | number): string => {
  const stringValue = String(value);
  // Prevent spreadsheet formula injection when the CSV is opened in Excel.
  const safeValue = /^[=+\-@]/.test(stringValue)
    ? `'${stringValue}`
    : stringValue;

  if (/["\n,]/.test(safeValue)) {
    return `"${safeValue.replace(/"/g, '""')}"`;
  }

  return safeValue;
};

export const exportTransactionsCsv = (
  transactions: Array<{
    date: string;
    category: string;
    description: string;
    type: string;
    amount: number;
    currency: string;
  }>,
): void => {
  const header = ["Date", "Category", "Description", "Type", "Amount", "Currency"];
  const rows = transactions.map((transaction) => [
    transaction.date,
    transaction.category,
    transaction.description,
    transaction.type,
    transaction.amount,
    transaction.currency,
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\n");

  downloadFile(
    `fintrack-transactions-${new Date().toISOString().slice(0, 10)}.csv`,
    csv,
    "text/csv;charset=utf-8",
  );
};

export const exportUserDataJson = (data: unknown): void => {
  downloadFile(
    `fintrack-data-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(data, null, 2),
    "application/json;charset=utf-8",
  );
};
