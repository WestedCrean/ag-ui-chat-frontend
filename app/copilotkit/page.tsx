"use client";

import { CopilotChat } from "@copilotkit/react-ui";

export default function CopilotKitPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-3xl h-[600px] rounded-lg shadow-lg overflow-hidden">
        <CopilotChat
          labels={{
            title: "AG-UI Chat (CopilotKit)",
            initial: "Hello! I'm connected to an AG-UI agent. How can I help you?",
            placeholder: "Type your message...",
          }}
          className="h-full"
        />
      </div>
    </div>
  );
}
