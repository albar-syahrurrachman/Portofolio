export default function BlogLoading() {
  return (
    <div className="container mx-auto px-4 pt-32 pb-24 max-w-6xl">
      <div className="mb-16">
        <div className="h-12 w-64 bg-muted rounded-lg animate-pulse mb-4" />
        <div className="h-5 w-96 bg-muted/60 rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="border border-border rounded-xl p-6 h-64 flex flex-col gap-4 animate-pulse bg-card"
          >
            <div className="flex gap-2">
              <div className="h-5 w-16 bg-muted rounded-full" />
              <div className="h-4 w-24 bg-muted/60 rounded" />
            </div>
            <div className="h-6 w-3/4 bg-muted rounded" />
            <div className="h-4 w-full bg-muted/60 rounded" />
            <div className="h-4 w-2/3 bg-muted/60 rounded" />
            <div className="mt-auto h-4 w-28 bg-muted/40 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
