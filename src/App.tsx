import { useState } from "react";
import ChatLayout from "./components/layout/ChatLayout";
import ProjectTitle from "./components/header/ProjectTitle";
import ModeTabs from "./components/mode/ModeTabs";
import SearchBox from "./components/search/SearchBox";

export default function App() {
  const [mode, setMode] = useState<"rapido" | "especialista">("rapido");
  const [deepThinking, setDeepThinking] = useState(true);
  const [smartSearch, setSmartSearch] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim().length === 0) {
      return;
    }
  };

  return (
    <ChatLayout>
      <div className="flex flex-col items-center gap-6">
        <ProjectTitle />
        <ModeTabs value={mode} onChange={setMode} />
        <SearchBox
          message={message}
          deepThinking={deepThinking}
          smartSearch={smartSearch}
          onMessageChange={setMessage}
          onToggleDeepThinking={() => setDeepThinking((value) => !value)}
          onToggleSmartSearch={() => setSmartSearch((value) => !value)}
          onSend={handleSend}
        />
      </div>
    </ChatLayout>
  );
}
