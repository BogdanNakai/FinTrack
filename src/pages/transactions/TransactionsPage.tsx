import ButtonPrimaryActions from "@/components/buttons/ButtonPrimaryActions";
import ButtonsActionsList from "@/components/buttons/ButtonsActionsList";
import FilterSelect from "@/components/form/FilterSelect";
import FilterBar, { FilterField } from "@/components/layout/FilterBar";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import EmptyState from "@/components/ui/EmptyState";
import {
  dateRangeOptions,
  sortOptions,
  transactionTypeFilterOptions,
} from "@/constants/app";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import TableTransaction from "@/features/transactions/component/TableTransaction";
import TransactionCardList from "@/features/transactions/component/TransactionCardList";
import { usePagination } from "@/hooks/usePagination";
import type { TDateRange, TSortOption } from "@/types/category.type";
import { useContext } from "react";

const PER_PAGE = 8;

const TransactionsPage = () => {
  const {
    transactions,
    dateRange,
    transactionType,
    sortOption,
    resultTransactions,
    setTransactionType,
    setDateRange,
    setSortOption,
  } = useContext(TransactionContext);
  const { openAddModal } = useContext(ModalContext);

  const { currentPage, pageCount, pageItems, setCurrentPage } = usePagination(
    resultTransactions,
    PER_PAGE,
  );

  const handleDateRangeChange = (value: string) => {
    setDateRange(value as TDateRange);
    setCurrentPage(1);
  };

  const handleTransactionTypeChange = (value: string) => {
    setTransactionType(value);
    setCurrentPage(1);
  };

  const handleSortOptionChange = (value: string) => {
    setSortOption(value as TSortOption);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setDateRange("All Time");
    setTransactionType("All Type");
    setSortOption("Newest First");
    setCurrentPage(1);
  };

  return (
    <PageShell active="transactions">
      <PageHeader
        title="Transactions"
        subtitle="Review, filter, and manage every movement of money"
        actions={
          <ButtonPrimaryActions textButton="Add Transaction" entity="transaction" />
        }
      />

      <FilterBar>
        <FilterField>
          <FilterSelect
            options={dateRangeOptions}
            label="Date Range"
            value={dateRange}
            onChange={handleDateRangeChange}
          />
        </FilterField>
        <FilterField>
          <FilterSelect
            options={transactionTypeFilterOptions}
            label="Type"
            value={transactionType}
            onChange={handleTransactionTypeChange}
          />
        </FilterField>
        <FilterField>
          <FilterSelect
            options={sortOptions}
            label="Sort By"
            value={sortOption}
            onChange={handleSortOptionChange}
          />
        </FilterField>
      </FilterBar>

      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Add your first income or expense to start seeing insights on your dashboard."
          actionLabel="Add Transaction"
          onAction={() => openAddModal("transaction")}
        />
      ) : resultTransactions.length === 0 ? (
        <EmptyState
          title="No transactions match these filters"
          description="Try a different date range or type, or reset the filters to see everything."
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <>
          <div className="card hidden w-full overflow-hidden sm:block">
            <div
              className="w-full overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Transactions table, scroll horizontally to see all columns"
            >
              <div className="min-w-[768px]">
                <TableTransaction
                  transactions={pageItems}
                  currentPage={currentPage}
                />
              </div>
            </div>
          </div>
          <p className="hidden pt-2 text-xs text-muted sm:block md:hidden">
            Swipe horizontally to see all columns.
          </p>
          <TransactionCardList transactions={pageItems} />
          <div className="pt-4">
            <ButtonsActionsList
              quantityCount={pageCount}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
    </PageShell>
  );
};

export default TransactionsPage;
