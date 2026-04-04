import DataTable from "../DataTable";

export const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback">
      <div className="header">
        <div className="header-image bg-dark-400 animate-pulse"></div>
        <div className="info">
          <div className="header-line-sm bg-dark-400 animate-pulse rounded"></div>
          <div className="header-line-lg bg-dark-400 animate-pulse rounded"></div>
        </div>
      </div>
      <div className="chart">
        <div className="chart-skeleton bg-dark-400 animate-pulse"></div>
      </div>
    </div>
  );
};

export const TrendingCoinsFallback = () => {
  const skeletonRows = [...Array(6)].map((_, i) => ({
    id: `skeleton-${i}`,
  }));

  const columns = [
    {
      header: "Title",
      cellClassName: "name-cell",
      cell: () => (
        <div className="name-link">
          <div className="name-image bg-dark-400 animate-pulse"></div>
          <div className="name-line bg-dark-400 animate-pulse rounded"></div>
        </div>
      ),
    },
    {
      header: "24h Change",
      cellClassName: "change-cell",
      cell: () => (
        <div className="change-line bg-dark-400 animate-pulse rounded"></div>
      ),
    },
    {
      header: "Price",
      cellClassName: "price-cell",
      cell: () => (
        <div className="h-4 w-20 bg-dark-400 animate-pulse rounded"></div>
      ),
    },
  ];

  return (
    <div id="trending-coins-fallback">
      <h4>Trending Coins</h4>
      <DataTable
        data={skeletonRows}
        columns={columns}
        rowKey={(row) => row.id}
        tableClassName="trending-coins-table"
        headerCellClassName="py-3!"
        bodyCellClassName="py-2!"
      />
    </div>
  );
};

export const CategoriesFallback = () => {
  const columns = [
    {
      header: "Category",
      cellClassName: "category-cell",
      cell: () => <div className="category-line skeleton" />,
    },
    {
      header: "Top Gainers",
      cellClassName: "top-gainers-cell",
      cell: () => (
        <div className="flex gap-1">
          <div className="gainer-image skeleton" />
          <div className="gainer-image skeleton" />
          <div className="gainer-image skeleton" />
        </div>
      ),
    },
    {
      header: "24h Change",
      cellClassName: "change-header-cell",
      cell: () => (
        <div className="change-cell">
          <div className="change-icon skeleton" />
          <div className="change-line skeleton" />
        </div>
      ),
    },
    {
      header: "Market Cap",
      cellClassName: "market-cap-cell",
      cell: () => <div className="value-skeleton-lg skeleton" />,
    },
    {
      header: "24h Volume",
      cellClassName: "volume-cell",
      cell: () => <div className="value-skeleton-md skeleton" />,
    },
  ];

  const dummyData = Array.from({ length: 10 }, (_, i) => ({ id: i }));

  return (
    <div id="categories-fallback">
      <h4>Top Categories</h4>
      <DataTable
        data={dummyData}
        columns={columns}
        rowKey={(item) => item.id}
        tableClassName="mt-3"
      />
    </div>
  );
};
