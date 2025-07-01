import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    // Load the Dialogflow script once
    const scriptId = "df-messenger-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1";
      script.async = true;
      document.head.appendChild(script);
    }

    // Optionally add the default chatbot on load with WELCOME intent
    createChatbot("WELCOME");
  }, []);

  const createChatbot = (intentName) => {
    // Remove existing widget if any
    const existing = document.querySelector("df-messenger");
    if (existing) existing.remove();

    const dfMessenger = document.createElement("df-messenger");
    dfMessenger.setAttribute("chat-title", "Borneo-Bliss");
    dfMessenger.setAttribute("agent-id", "3ed076d8-a402-4409-96f3-39483b388c75");
    dfMessenger.setAttribute("language-code", "en");
    dfMessenger.setAttribute("intent", intentName);
    dfMessenger.setAttribute("chat-icon", "/chat-icon.png");
    dfMessenger.setAttribute("theme-color", "#F8A348");

    dfMessenger.style.position = "fixed";
    dfMessenger.style.bottom = "96px";
    dfMessenger.style.right = "24px";
    dfMessenger.style.zIndex = "999";

    document.body.appendChild(dfMessenger);
  };

  window.triggerIntent = createChatbot;

  return null;
}