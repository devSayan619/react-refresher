import { useEffect, useState } from "react";
import classes from "./styles.module.css";
import TodoItem from "./components/todo-item/TodoItem";
import TodoDetails from "./components/todo-details/TodoDetails";
import { Skeleton } from "@mui/material";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [todoDetails, setTodoDetails] = useState(null);
  const [openDialoge, setOpenDialoge] = useState(false);

  async function fetchListOfTodos() {
    try {
      setIsLoading(true);
      const res = await fetch("https://dummyjson.com/todos");
      if (!res.ok) {
        throw new Error("data not found");
      }
      const data = await res.json();

      if (data?.todos && data?.todos?.length > 0) {
        setIsLoading(false);
        setTodoList(data?.todos);
        setErrorMsg(" ");
      } else {
        setTodoList([]);
      }
      console.log(data.todos);
    } catch (err) {
      setErrorMsg(err);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  async function fetchSelectedTodoID(selectedId) {
    console.log(selectedId);
    try {
      const res = await fetch(`https://dummyjson.com/todos/${selectedId}`);
      const details = await res.json();
      if (details) {
        setTodoDetails(details);
        setOpenDialoge(true);
      } else {
        setTodoDetails(null);
        setOpenDialoge(false);
      }
    } catch (e) {
      console.error(e);
    }
  }

  if (isLoading) {
    <Skeleton variant="rectangulat" width={650} height={650}></Skeleton>;
  }

  useEffect(() => {
    fetchListOfTodos();
  }, []);

  return (
    <div className={classes.mainWrapper}>
      <h1 className={classes.headerTitle}>Simple todo App</h1>
      <div className={classes.todoListWrapper}>
        {isLoading && (
          <Skeleton variant="rectangulat" width={650} height={650}></Skeleton>
        )}
        {todoList && todoList.length > 0
          ? todoList.map((todoItem) => (
              <TodoItem
                key={todoItem.id}
                todo={todoItem}
                fetchSelectedTodoID={fetchSelectedTodoID}
              />
            ))
          : null}
      </div>
      <TodoDetails
        openDialoge={openDialoge}
        todoDetails={todoDetails}
        setOpenDialoge={setOpenDialoge}
        setTodoDetails={setTodoDetails}
      />
    </div>
  );
}

export default App;
