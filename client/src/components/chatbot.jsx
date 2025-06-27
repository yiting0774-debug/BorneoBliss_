import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    if (document.querySelector("df-messenger")) return;

    const dfMessenger = document.createElement("df-messenger");
    dfMessenger.setAttribute("chat-title", "Borneo-Bliss");
    dfMessenger.setAttribute("agent-id", "3ed076d8-a402-4409-96f3-39483b388c75");
    dfMessenger.setAttribute("language-code", "en");
    dfMessenger.setAttribute("intent", "WELCOME");
    dfMessenger.setAttribute("chat-icon", "/chat-icon.png");

    // 👇 Keep it fixed, but position it higher
    dfMessenger.style.position = "fixed";
    dfMessenger.style.bottom = "96px"; // place above scroll button
    dfMessenger.style.right = "24px";
    dfMessenger.style.zIndex = "999";

    document.body.appendChild(dfMessenger);
  }, []);

  return null; // Don’t render anything in JSX
}
