type ToggleButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export default function ToggleButton({
  label,
  active,
  onClick,
}: ToggleButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        active
          ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200"
          : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:bg-slate-800/80"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${active ? "bg-cyan-300" : "bg-slate-500"}`}
      />
      {label}
    </button>
  );
}
