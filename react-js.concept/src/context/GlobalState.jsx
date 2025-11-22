import { useState } from "react";
import { GlobalContext } from "./GlobalContext";

// ! create the context

// ! create the global state that receipe component as a chidren

function GlobalState({ children }) {
  const [theme, setTheme] = useState("light");
  return (
    <GlobalContext.Provider value={{ theme, setTheme }}>
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalState;
