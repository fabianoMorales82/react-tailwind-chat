import ToggleButton from "../ui/ToggleButton";
import SendButton from "../ui/SendButton";

type SearchControlsProps = {
  deepThinking: boolean;
  smartSearch: boolean;
  message: string;
  onToggleDeepThinking: () => void;
  onToggleSmartSearch: () => void;
  onSend: () => void;
};

export default function SearchControls({
  deepThinking,
  smartSearch,
  message,
  onToggleDeepThinking,
  onToggleSmartSearch,
  onSend,
}: SearchControlsProps) {
  const isSendDisabled = message.trim().length === 0;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
      <div className="flex flex-wrap gap-2">
        <ToggleButton
          label="Pensamento profundo"
          active={deepThinking}
          onClick={onToggleDeepThinking}
        />
        <ToggleButton
          label="Pesquisa Inteligente"
          active={smartSearch}
          onClick={onToggleSmartSearch}
        />
      </div>

      <SendButton disabled={isSendDisabled} onClick={onSend} />
    </div>
  );
}
