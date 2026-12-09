export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4" role="status" aria-live="polite">
      <div className="relative w-12 h-12">
        <span className="loader-track absolute inset-0 rounded-full" />
        <span className="loader-arc absolute inset-0 rounded-full animate-spin" />
        <span className="absolute inset-[15px] rounded-full bg-[var(--primary)] opacity-80 animate-pulse" />
      </div>
      <p className="text-sm font-medium text-sub">{label}...</p>
    </div>
  );
}