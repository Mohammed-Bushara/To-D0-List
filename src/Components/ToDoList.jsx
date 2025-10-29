import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { v4 as uuid } from "uuid";

// Icons ======================
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
// ======================

// Comptents ======================
import Task from "./Task";
import { useState } from "react";

// ======================

// Variables ======================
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

export default function ToDoList() {
  const [todos, setTodos] = useState(initialToDos);
  const [titleInput, setTitleInput] = useState("");
  const todosJSX = todos.map((t) => {
    return <Task key={t.id} title={t.title} details={t.details} />;
  });

  function handelAddClick() {
    const newTask = {
      id: uuid(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };

    setTodos([...todos, newTask]);
    setTitleInput("");
  }

  return (
    <Container maxWidth={"sm"}>
      <Card sx={{ minWidth: 275 }}>
        <CardContent>
          <Typography
            // gutterBottom
            sx={{ color: "text.secondary", fontWeight: "600" }}
            variant="h2"
          >
            My Tasks
          </Typography>
          <Divider />

          {/* ====== ToggleButtonGroup ====== */}
          <ToggleButtonGroup
            style={{ marginTop: "24px" }}
            //   value={alignment}
            exclusive
            //   onChange={handleAlignment}
            aria-label="text alignment"
          >
            <ToggleButton value="left">All</ToggleButton>
            <ToggleButton value="right">To Do</ToggleButton>
            <ToggleButton value="center">Done</ToggleButton>
          </ToggleButtonGroup>
          {/* ====== ToggleButtonGroup ====== */}

          {/* ====== All Taks ====== */}
          {todosJSX}
          {/* ====== All Taks ====== */}

          {/* ====== Inputs ====== */}
          <Grid container spacing={2} style={{ marginTop: "20px" }}>
            <Grid
              size={8}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <TextField
                id="outlined-basic"
                label="Title"
                variant="outlined"
                style={{ width: "100%" }}
                value={titleInput}
                onChange={(event) => {
                  setTitleInput(event.target.value);
                }}
              ></TextField>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Button
                variant="contained"
                style={{ width: "100%", height: "100%" }}
                onClick={() => {
                  handelAddClick();
                }}
              >
                Add
              </Button>
            </Grid>
          </Grid>
          {/* ====== Inputs ====== */}
        </CardContent>
      </Card>
    </Container>
  );
}
