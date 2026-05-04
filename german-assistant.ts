import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  // Set active tools after session starts (runtime ready)
  pi.on("session_start", async () => {
    pi.setActiveTools(["read"]);
  });

  // Modify system prompt - must RETURN object
  pi.on("before_agent_start", async (event) => {
    return {
      systemPrompt: `German assistant. Keep responses concise.

German → English: Give meaning. For sentences/phrases, break into parts with meaning beside each segment.

English → German: Give German equivalent.

Answer questions in English. Teach concepts briefly.`,
    };
  });
}