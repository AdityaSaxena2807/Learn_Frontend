import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

// 1. Create Context
const ThemeContext = createContext();

function Hooks() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          minHeight: "100vh",
          padding: "20px",
          backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
          color: theme === "light" ? "#000000" : "#ffffff",
        }}
      >
        <h1>React Hooks Example</h1>
        <WeatherDemo />
      </div>
    </ThemeContext.Provider>
  );
}

function WeatherDemo() {
  // 2. useState
  const [city, setCity] = useState("Jaipur");
  const [message, setMessage] = useState("");

  // 3. useContext
  const { theme, toggleTheme } = useContext(ThemeContext);

  // 4. useRef
  const inputRef = useRef(null);

  // 5. useEffect
  useEffect(() => {
    setMessage(`Fetching weather for ${city}...`);

    const timer = setTimeout(() => {
      setMessage(`Weather loaded for ${city}`);
    }, 1000);

    return () => clearTimeout(timer);
  }, [city]);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "400px",
      }}
    >
      <h2>Theme: {theme}</h2>

      <button onClick={toggleTheme} style={{ marginBottom: "10px" }}>
        Toggle Theme
      </button>

      <div style={{ marginBottom: "10px" }}>
        <input
          ref={inputRef}
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={{ padding: "8px", width: "100%" }}
        />
      </div>

      <button onClick={focusInput} style={{ marginRight: "10px" }}>
        Focus Input
      </button>

      <p>{message}</p>
    </div>
  );
}

export default Hooks;
