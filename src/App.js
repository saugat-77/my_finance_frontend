import { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  // Fetch chat history on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/history`);
      const data = await res.json();
      setChatHistory(data.messages);
    } catch (err) {
      console.error("Failed to fetch chat history:", err);
    }
  };  

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setMessage("");

      // Refresh chat history
      fetchHistory();
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>Stock Chatbot</h2>

      <div style={styles.chatBox}>
        {chatHistory.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.role === "user" ? "right" : "left",
              marginBottom: "10px",
            }}
          >
            <strong>{msg.role === "user" ? "You:" : "Bot:"}</strong>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>

      <input
        style={styles.input}
        type="text"
        placeholder="Ask about a stock or anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button style={styles.button} onClick={sendMessage} disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  chatBox: {
    minHeight: "200px",
    border: "1px solid #ddd",
    padding: "10px",
    marginBottom: "10px",
    background: "#f9f9f9",
    overflowY: "auto",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 20px",
    cursor: "pointer",
  },
};

export default App;
