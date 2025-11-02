import { useState } from "react";
import "./App.css";
import ToDoList from "./Components/ToDoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { v4 as uuid } from "uuid";

import { TodosContext } from "./Contexts/todosContext";


const theme = createTheme({
  typography: {
    fontFamily: ["Nano_Ar"],
  },
});

const initialToDos = [
  {
    id: uuid(),
    title: "Google Course",
    details: "Google Course in Data Analyst Filed",
    isCompleted: false,
  },
  {
    id: uuid(),
    title: "Go to GYM",
    details: "Go with my brother and frends",
    isCompleted: false,
  },
  {
    id: uuid(),
    title: "English Grammar",
    details: "Improve my english grammar and write skills",
    isCompleted: false,
  },
];

function App() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState(initialToDos);

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          width: "100vw",
          backgroundColor: "#191b16",
          textAlign: "center",
          paddingTop: "50px",
        }}
      >
        <TodosContext.Provider value={{todos:todos, setTodos:setTodos}}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
