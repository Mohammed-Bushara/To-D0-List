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

// Comptents ======================
import Task from "./Task";
import { useState, useContext, useEffect, useMemo } from "react";
import { TodosContext } from "../Contexts/todosContext";

// =======================

// Dialog ================

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
// =======================

// Variables ======================

export default function ToDoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [dislpayTaskType, setDislpayTaskType] = useState("all");

  // =============================================
  const [dialogTask, setDialogTask] = useState([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  // =============================================

  const completedTasks = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);
  const notCompletedTasks = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  let taskToBeRendered = todos;

  if (dislpayTaskType == "completed") {
    taskToBeRendered = completedTasks;
  } else if (dislpayTaskType == "non-completed") {
    taskToBeRendered = notCompletedTasks;
  } else {
    taskToBeRendered = todos;
  }

  function handelAddClick() {
    const newTask = {
      id: uuid(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };

    const updatedTasks = [...todos, newTask];
    setTodos(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTitleInput("");
  }

  function changeDisplayType(e) {
    setDislpayTaskType(e.target.value);
  }

  useEffect(() => {
    const storageTasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
    setTodos(storageTasks);
  }, []);

  // HANDELARSS ============================================
  function showEditDialogBtn(todo) {
    setDialogTask(todo);
    setShowEditDialog(true);
  }
  function handelEditTask() {
    const updatedTasks = todos.map((t) => {
      if (t.id == dialogTask.id) {
        return { ...t, title: dialogTask.title, details: dialogTask.details };
      } else {
        return t;
      }
    });

    setTodos(updatedTasks);
    setShowEditDialog(false);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }

  function handelEditDialog() {
    setShowEditDialog(false);
  }
  // ===================================
  function showDeleteDialogBtn(todo) {
    setDialogTask(todo);
    setShowDeleteDialog(true);
  }

  function hadelCloseDialog() {
    setShowDeleteDialog(false);
  }

  function handelDeleteClick() {
    const updatedTasks = todos.filter((to) => {
      return to.id != dialogTask.id;
    });
    setTodos(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    hadelCloseDialog();
  }

  const todosJSX = taskToBeRendered.map((t) => {
    return (
      <Task
        key={t.id}
        todo={t}
        showDelete={showDeleteDialogBtn}
        showEdit={showEditDialogBtn}
      />
    );
  });

  return (
    <>
      {/* Edit Dialog */}

      <Dialog open={showEditDialog} onClose={handelEditDialog}>
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Edit Your tasks and add Details for it
          </DialogContentText>

          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="title"
            label="Title"
            type="text"
            fullWidth
            variant="standard"
            value={dialogTask.title}
            onChange={(e) => {
              setDialogTask({ ...dialogTask, title: e.target.value });
            }}
          />
          <TextField
            margin="dense"
            id="name"
            name="details"
            label="Details"
            type="text"
            fullWidth
            variant="standard"
            value={dialogTask.details}
            onChange={(e) => {
              setDialogTask({ ...dialogTask, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelEditDialog}>Cancel</Button>
          <Button
            onClick={handelEditTask}
            type="submit"
            form="subscription-form"
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      {/*=== Edit Dialog ===*/}
      {/* Delete Dialog */}
      <Dialog
        open={showDeleteDialog}
        onClose={hadelCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Delete Task!</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are You sure you want to delete this task.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={hadelCloseDialog}>Cansle</Button>
          <Button onClick={handelDeleteClick} autoFocus>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
      {/* Delete Dialog */}
      <Container maxWidth={"sm"}>
        <Card
          sx={{ minWidth: 275 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }}
        >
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
              exclusive
              value={dislpayTaskType}
              onChange={changeDisplayType}
              aria-label="text alignment"
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="non-completed">To Do</ToggleButton>
              <ToggleButton value="completed">Done</ToggleButton>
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
                  disabled={titleInput.length == 0}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
            {/* ====== Inputs ====== */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
