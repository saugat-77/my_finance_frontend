import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(data.response);
    } catch (err) {
      setResponse("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>Stock Chatbot</h2>

      <input
        style={styles.input}
        type="text"
        placeholder="Ask about a stock or anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button style={styles.button} onClick={sendMessage}>
        Send
      </button>

      {loading && <p>Loading...</p>}

      {response && (
        <div style={styles.response}>
          <strong>Response:</strong>
          <p>{response}</p>
        </div>
      )}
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
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 20px",
    cursor: "pointer",
  },
  response: {
    marginTop: "20px",
    padding: "10px",
    background: "#f4f4f4",
  },
};

export default App;
