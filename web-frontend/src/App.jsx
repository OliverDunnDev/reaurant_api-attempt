import { useState } from "react";
import "./index.css";
import { checkAvailability } from "./bookingApi";

export default function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! Ask me about availability." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      let botReply = "I’m not sure what you mean.";

      if (userMsg.text.toLowerCase().includes("availability")) {
        const dateIso = "2025-08-15";
        const partySize = 4;

        const data = await checkAvailability(dateIso, partySize);

        // Defensive check if data or data.available_slots is missing
        if (data && Array.isArray(data.available_slots)) {
          const availableTimes = data.available_slots
            .filter((s) => s.available)
            .map((s) => `${s.time} (max ${s.max_party_size})`)
            .join(", ");

          botReply = availableTimes || "No available slots.";
        } else if (data.error) {
          botReply = `Error: ${data.message || "Unknown error"}`;
        }
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  // Helper to render multiline messages with line breaks
  function renderMessageText(text) {
    return text.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ));
  }

  return (
    <div className="chat-wrapper">
      <div className="messages">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`message-bubble ${m.sender === "user" ? "message-user" : "message-bot"}`}
          >
            {renderMessageText(m.text)}
          </div>
        ))}
        {loading && <div className="typing">Bot is typing...</div>}
      </div>
      <div className="input-area">
        <textarea
          className="input-box"
          // rows="1"  <-- you can remove this or set min-height in CSS
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage} className="send-btn">
          Send
        </button>
      </div>
    </div>
  );
}
