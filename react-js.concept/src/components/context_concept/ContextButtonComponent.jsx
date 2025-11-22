import React, { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext";

const ContextButtonComponent = () => {
  const { theme, setTheme } = useContext(GlobalContext);

  function toggleButton() {
    setTheme(theme === "light" ? "dark" : "light");
  }
  return <button onClick={toggleButton}>Change text</button>;
};

export default ContextButtonComponent;
