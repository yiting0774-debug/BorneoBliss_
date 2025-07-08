import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    const scriptId = "chtl-script";

    // Set global config for Chatling
    window.chtlConfig = {
      chatbotId: "5974771368",
    };

    // Prevent duplicate script injections
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "text/javascript";
      script.async = true;
      script.setAttribute("data-id", "5974771368");
      script.src = "https://chatling.ai/js/embed.js";

      document.head.appendChild(script);
    }
  }, []);

  return null;
}
