interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Loading synthesizer...",
}) => (
  <div className="flex justify-center items-center min-h-[100px] w-full">
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0d1118] border border-white/[0.08] text-sm font-mono text-slate-400">
      <svg
        className="animate-spin h-4 w-4 text-cyan-400"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <span>{message}</span>
    </div>
  </div>
);

export default LoadingSpinner;
