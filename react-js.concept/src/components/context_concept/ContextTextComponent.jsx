import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext";

const ContextTextComponent = () => {
  const { theme } = useContext(GlobalContext);
  return (
    <h1
      style={{
        fontSize: theme === "light" ? "50px" : "100px",
        backgroundColor: theme === "light" ? "black" : "white",
        color: theme === "light" ? "white" : "black",
      }}
    >
      Sayan Mandal
    </h1>
  );
};

export default ContextTextComponent;
