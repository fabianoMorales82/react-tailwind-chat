type SearchTextareaProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchTextarea({
  value,
  onChange,
}: SearchTextareaProps) {
  return (
    <div className="flex-1">
      <label htmlFor="jarvis-input" className="sr-only">
        Pergunte ao Jarvis
      </label>
      <textarea
        id="jarvis-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        placeholder="Pergunte ao Jarvis..."
        className="min-h-[150px] w-full resize-none bg-transparent text-base leading-7 text-slate-100 outline-none placeholder:text-slate-500"
      />
    </div>
  );
}
