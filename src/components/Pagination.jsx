export default function Pagination({
  page,
  hasNextPage,
  onPageChange,
  isFetching,
}) {
  return (
    <div className="pagination">
      <button
        type="button"
        className="secondary-btn"
        disabled={page <= 1 || isFetching}
        onClick={() => onPageChange(page - 1)}
      >
        ← Назад
      </button>

      <span className="page-indicator">
        Страница {page}
        {!hasNextPage && " (последняя)"}
      </span>

      <button
        type="button"
        className="secondary-btn"
        disabled={!hasNextPage || isFetching}
        onClick={() => onPageChange(page + 1)}
      >
        Вперёд →
      </button>
    </div>
  );
}