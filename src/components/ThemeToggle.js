// ThemeToggle.js
import"../App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import React, { useEffect, useState } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <div>
      <button
        className="thebtn"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? (
          <>
            <i className="fa-solid fa-moon moo"></i> 
          </>
        ) : (
          <>
            <i className="fa-solid fa-sun lig"></i>
          </>
        )}
      </button>
    </div>
  );
}

export default ThemeToggle;
