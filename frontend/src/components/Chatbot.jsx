import { useState } from "react";
import { chatWithSofia } from "../services/api";

export default function Chatbot() {

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {

    const data = await chatWithSofia(message);

    setReply(data.reply);
  };

  return (
    <div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask Sofia..."
      />

      <button onClick={sendMessage}>
        Ask
      </button>

      <p>{reply}</p>

    </div>
  );
}