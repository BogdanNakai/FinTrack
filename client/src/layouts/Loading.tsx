const Loading = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[70vh] items-center justify-center"
    >
      <div className="flex flex-col items-center gap-3" role="status">
        <span
          aria-hidden="true"
          className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#cbd5e1] border-t-brand-line"
        />
        <p className="text-sm font-medium text-muted">Loading FinTrack…</p>
      </div>
    </main>
  );
};

export default Loading;
