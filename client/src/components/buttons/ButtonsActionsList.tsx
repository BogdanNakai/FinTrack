import type { IButtonPaginations } from "./Buttons.type";

type TPageItem = number | "ellipsis-start" | "ellipsis-end";

const getPageItems = (currentPage: number, quantityCount: number): TPageItem[] => {
  if (quantityCount <= 7) {
    return Array.from({ length: quantityCount }, (_, index) => index + 1);
  }

  const items: TPageItem[] = [1];
  const start = Math.max(2, Math.min(currentPage - 1, quantityCount - 3));
  const end = Math.min(quantityCount - 1, Math.max(currentPage + 1, 4));

  if (start > 2) {
    items.push("ellipsis-start");
  }

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (end < quantityCount - 1) {
    items.push("ellipsis-end");
  }

  items.push(quantityCount);

  return items;
};

const baseButton =
  "flex h-11 min-w-11 items-center justify-center rounded-lg border border-line px-3 text-sm font-medium transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const idleButton =
  "bg-white text-ink hover:bg-brand-strong hover:text-white disabled:hover:bg-white disabled:hover:text-ink";

const activeButton =
  "border-brand-strong bg-brand-strong text-white hover:bg-brand-strong";

const ButtonsActionsList = ({
  quantityCount,
  currentPage,
  onPageChange,
}: IButtonPaginations) => {
  if (quantityCount <= 1) return null;

  const pageItems = getPageItems(currentPage, quantityCount);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2 py-1.5"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className={`${baseButton} ${idleButton}`}
      >
        Prev
      </button>
      {pageItems.map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            aria-current={item === currentPage ? "page" : undefined}
            aria-label={`Page ${item}`}
            onClick={() => onPageChange(item)}
            className={`${baseButton} ${
              item === currentPage ? activeButton : idleButton
            }`}
          >
            {item}
          </button>
        ) : (
          <span
            key={item}
            aria-hidden="true"
            className="flex h-11 w-6 items-center justify-center text-sm text-muted"
          >
            …
          </span>
        ),
      )}
      <button
        type="button"
        disabled={currentPage >= quantityCount}
        onClick={() =>
          onPageChange(Math.min(quantityCount, currentPage + 1))
        }
        className={`${baseButton} ${idleButton}`}
      >
        Next
      </button>
    </nav>
  );
};

export default ButtonsActionsList;
