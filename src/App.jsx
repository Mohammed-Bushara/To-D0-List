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

  palette: {
    primary: {
      main: "#004d40",
    },
  },
});

const initialToDos = [];

function App() {
  const [todos, setTodos] = useState(initialToDos);

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          width: "100vw",
          backgroundColor: "#191b16",
          textAlign: "center",
        }}
      >
        <TodosContext.Provider value={{ todos: todos, setTodos: setTodos }}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
