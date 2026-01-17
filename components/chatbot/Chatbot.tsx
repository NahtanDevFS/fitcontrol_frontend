"use client";

import { useEffect } from "react";

const Chatbot = () => {
  useEffect(() => {
    const chatbotId = process.env.NEXT_PUBLIC_CHATBASE_ID;

    if (!chatbotId) {
      console.error("Chatbase ID no está configurado.");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://www.chatbase.co/embed.min.js";
    script.defer = true;
    script.id = chatbotId;

    if (!document.getElementById(chatbotId)) {
      document.body.appendChild(script);
    }

    window.chatbaseConfig = {
      chatbotId: chatbotId,
    };

    return () => {
      const existingScript = document.getElementById(chatbotId);
      if (existingScript) {
        existingScript.remove();
      }

      const widget = document.getElementById("chatbase-bubble-window");
      if (widget) {
        widget.remove();
      }

      const bubbleButton = document.getElementById("chatbase-bubble-button");
      if (bubbleButton) {
        bubbleButton.remove();
      }

      // Limpia la configuración global
      delete window.chatbaseConfig;
    };
  }, []);

  return null; //El componente en sí no renderiza nada, solo añade el script
};

export default Chatbot;
