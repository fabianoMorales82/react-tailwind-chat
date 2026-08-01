type SendButtonProps = {
  disabled: boolean;
  onClick: () => void;
};

export default function SendButton({ disabled, onClick }: SendButtonProps) {
  return (
    <button
      type="button"
      aria-label="Enviar mensagem"
      disabled={disabled}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        disabled
          ? "cursor-not-allowed border-slate-700/80 bg-slate-900/70 text-slate-500"
          : "border-cyan-400/70 bg-cyan-500 text-slate-950 hover:bg-cyan-400"
      }`}
    >
      →
    </button>
  );
}
