import { useMemo, useState } from "react";

/**
 * Keeps page state local to a page and guarantees the current page always
 * points at an existing slice of the list, without state updates in effects.
 */
export const usePagination = <TItem>(items: TItem[], perPage: number) => {
  const [requestedPage, setRequestedPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const currentPage = Math.min(requestedPage, pageCount);
  const start = (currentPage - 1) * perPage;

  const pageItems = useMemo(
    () => items.slice(start, start + perPage),
    [items, start, perPage],
  );

  const setCurrentPage = (page: number) => setRequestedPage(page);

  return { currentPage, pageCount, pageItems, setCurrentPage };
};
