import "./App.css";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import { useState } from "react";

const App = () => {
  const [isDarkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <main
      style={{ display: "flex" }}
      className={isDarkMode ? "dark-mode" : "light-mode"}
    >
      <img
        style={{ width: "200px" }}
        src="https://pliki.meczyki.pl/_nuxt/meczyki-logotyp-fullcolor-reversed.svg"
        alt="Meczyki Logo"
      />

      <DarkModeSwitch
        style={{ marginBottom: "1rem" }}
        checked={isDarkMode}
        onChange={setDarkMode}
        size={30}
      />
      <div>
        <button id="nav">NEWSY</button>
        <button id="nav">WYNIKI NA ŻYWO</button>
        <button id="nav">SPORTBUZZ</button>
        <button id="nav">SKRÓTY</button>
        <button id="nav">TYPY</button>
        <button id="nav">BUKMACHERZY</button>
        <button>zaloguj się</button>
      </div>
    </main>
  );
};

export default App;
