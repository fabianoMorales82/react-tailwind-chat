import ModeTab from "./ModeTab";

type ModeTabsProps = {
  value: "rapido" | "especialista";
  onChange: (mode: "rapido" | "especialista") => void;
};

export default function ModeTabs({ value, onChange }: ModeTabsProps) {
  return (
    <div
      className="flex justify-center gap-2"
      role="tablist"
      aria-label="Escolha um modo"
    >
      <ModeTab
        label="Rápido"
        active={value === "rapido"}
        onClick={() => onChange("rapido")}
      />
      <ModeTab
        label="Especialista"
        active={value === "especialista"}
        onClick={() => onChange("especialista")}
      />
    </div>
  );
}
