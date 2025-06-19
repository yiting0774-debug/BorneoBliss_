import { useEffect, useRef } from "react";

export default function Chatbot() {
  const botContainerRef = useRef(null);

  useEffect(() => {
    // Avoid duplicate injection
    if (document.querySelector("df-messenger")) return;

    // Inject Dialogflow Messenger component
    const dfMessenger = document.createElement("df-messenger");
    dfMessenger.setAttribute("chat-title", "Borneo-Bliss");
    dfMessenger.setAttribute("agent-id", "3ed076d8-a402-4409-96f3-39483b388c75");
    dfMessenger.setAttribute("language-code", "en");
    dfMessenger.setAttribute("intent", "WELCOME");

    dfMessenger.setAttribute("chat-icon", "/chat-icon.png");

    // Position above ScrollToTopButton
    dfMessenger.style.position = "fixed";
    dfMessenger.style.bottom = "96px";
    dfMessenger.style.right = "24px";
    dfMessenger.style.zIndex = "999";

    // Mount the chatbot
    if (botContainerRef.current) {
      botContainerRef.current.appendChild(dfMessenger);
    }
  }, []);

  return <div ref={botContainerRef} />;
}