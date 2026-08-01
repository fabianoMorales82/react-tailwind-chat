import SearchTextarea from "./SearchTextarea";
import SearchControls from "./SearchControls";

type SearchBoxProps = {
  message: string;
  deepThinking: boolean;
  smartSearch: boolean;
  onMessageChange: (value: string) => void;
  onToggleDeepThinking: () => void;
  onToggleSmartSearch: () => void;
  onSend: () => void;
};

export default function SearchBox({
  message,
  deepThinking,
  smartSearch,
  onMessageChange,
  onToggleDeepThinking,
  onToggleSmartSearch,
  onSend,
}: SearchBoxProps) {
  return (
    <section className="rounded-[28px] border border-slate-700/70 bg-slate-950/60 p-4 shadow-[0_18px_60px_rgba(2,6,23,0.45)] backdrop-blur sm:p-5">
      <SearchTextarea value={message} onChange={onMessageChange} />
      <SearchControls
        deepThinking={deepThinking}
        smartSearch={smartSearch}
        message={message}
        onToggleDeepThinking={onToggleDeepThinking}
        onToggleSmartSearch={onToggleSmartSearch}
        onSend={onSend}
      />
    </section>
  );
}
