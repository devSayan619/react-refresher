import { useEffect, useState } from "react";
import classes from "./styles.module.css";
import TodoItem from "./components/todo-item/TodoItem";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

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

  useEffect(() => {
    fetchListOfTodos();
  }, []);

  return (
    <div className={classes.mainWrapper}>
      <h1 className={classes.headerTitle}>Simple todo App</h1>
      <div className={classes.todoListWrapper}>
        {isLoading && <div>...loading</div>}
        {todoList && todoList.length > 0
          ? todoList.map((todoItem) => (
              <TodoItem key={todoItem.id} todo={todoItem} />
            ))
          : null}
      </div>
    </div>
  );
}

export default App;
