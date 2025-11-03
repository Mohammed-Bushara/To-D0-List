import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

// Icons =================
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeEditOutlinedIcon from "@mui/icons-material/ModeEditOutlined";
// =======================

// Dialog ================
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
// =======================

import { useContext } from "react";
import { TodosContext } from "../Contexts/todosContext";

const Task = ({ todo }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [updatedTask, setUpdatedTask] = useState({
    title: todo.title,
    details: todo.details,
  });
  const { todos, setTodos } = useContext(TodosContext);

  // Handel Click Functuions :
  function handelOnCheck() {
    const updatedTasks = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }

  function handelDeleteClick() {
    const updatedTasks = todos.filter((to) => {
      return to.id != todo.id;
    });
    setTodos(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }

  function handelEditTask() {
    const updatedTasks = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updatedTask.title, details: updatedTask.details };
      } else {
        return t;
      }
    });

    setTodos(updatedTasks);
    setShowEditDialog(false);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }

  function hadelCloseDialog() {
    setShowDeleteDialog(false);
  }

  function handelEditDialog() {
    setShowEditDialog(false);
  }
  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        open={showDeleteDialog}
        onClose={hadelCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Delte Task!</DialogTitle>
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
            value={updatedTask.title}
            onChange={(e) => {
              setUpdatedTask({ ...updatedTask, title: e.target.value });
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
            value={updatedTask.details}
            onChange={(e) => {
              setUpdatedTask({ ...updatedTask, details: e.target.value });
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

      <Card
        sx={{
          backgroundColor: "#123122",
          color: "#fff",
          margin: "10px",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                gutterBottom
                variant="h5"
                style={{
                  textAlign: "left",
                  marginLeft: "8px",
                  fontWeight: "400",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                gutterBottom
                variant="h6"
                style={{
                  textAlign: "left",
                  marginLeft: "8px",
                  fontWeight: "100",
                  fontSize: "14px",
                }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              {/* === CheckIcon === */}
              <IconButton
                onClick={() => {
                  handelOnCheck();
                }}
                className="iconButton"
              >
                <CheckIcon
                  style={{
                    color: todo.isCompleted ? "white" : "#1dd81dff",
                    background: todo.isCompleted ? "#1dd81dff" : "white",
                    border: "solid #1dd81dff 3px",
                    padding: 2,
                    borderRadius: "50%",
                  }}
                />
              </IconButton>
              {/* ====== CheckIcon ====== */}
              <IconButton
                className="iconButton"
                onClick={() => {
                  setShowEditDialog(true);
                }}
              >
                <ModeEditOutlinedIcon
                  style={{
                    color: "#1769aa",
                    background: "white",
                    border: "solid #1769aa 3px",
                    borderRadius: "50%",
                    padding: 2,
                  }}
                />
              </IconButton>
              {/* === DeleteIcon === */}
              <IconButton
                className="iconButton"
                onClick={() => {
                  setShowDeleteDialog(true);
                }}
              >
                <DeleteIcon
                  style={{
                    color: "#c34a4aff",
                    background: "white",
                    border: "solid #c34a4aff 3px",
                    borderRadius: "50%",
                    padding: 2,
                  }}
                />
              </IconButton>
              {/* === DeleteIcon === */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Task;
