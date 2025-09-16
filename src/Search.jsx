import React, { useState } from "react";


const EmojiSearchApp = () => {
  const api_key = 'ef13333e2cfc22bdeb38dff27ce195e0de9e225c';
  
  const [searchTerm, setSearchTerm] = useState("");
  const [foundEmoji, setFoundEmoji] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!searchTerm.trim()) return;

    const api_url = `https://emoji-api.com/emojis?search=${encodeURIComponent(searchTerm)}&access_key=${api_key}`;

    fetch(api_url)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setFoundEmoji(data[0]); 
          setError("");
        } else {
          setFoundEmoji(null);
          setError("No matching emoji found.");
        }
      })
      .catch((err) => {
        console.error("Error fetching emoji:", err);
        setError("Error fetching emoji.");
      });
      
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🔍 Emoji Search App</h1>

      <input
        type="text"
        placeholder="Type emoji name (e.g., smile, cat)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "0.5rem", width: "300px", marginRight: "1rem" }}
      />
      
      <button onClick={handleSearch} style={{ padding: "0.5rem 1rem" }}>
        Search
      </button>

      <div style={{ marginTop: "2rem", fontSize: "1.5rem" }}>
        {foundEmoji ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "3rem" }}>{foundEmoji.character}</div>
            <div style={{ fontSize: "1rem", maxWidth: "300px" }}>
            </div>
          </div>
        ) : (
          error && <p>{error}</p>
        )}
      </div>
    </div>
  );
};

export default EmojiSearchApp;
