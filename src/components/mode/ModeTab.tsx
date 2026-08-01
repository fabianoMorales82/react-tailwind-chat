type ModeTabProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export default function ModeTab({ label, active, onClick }: ModeTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        active
          ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200 shadow-[0_0_0_1px_rgba(34,211,238,0.2)]"
          : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:bg-slate-800/80"
      }`}
    >
      {label}
    </button>
  );
}
