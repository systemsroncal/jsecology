interface LoadingFallbackProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingFallback({
  message = "Cargando...",
  fullScreen = false,
}: LoadingFallbackProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen ? "min-h-screen" : "min-h-[400px]"
      } bg-surface`}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-industrial-700" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand-500 border-r-brand-400" />
      </div>
      <p className="text-sm text-industrial-400 font-body tracking-wide">
        {message}
      </p>
    </div>
  );
}
