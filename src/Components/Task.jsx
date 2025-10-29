import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";

// Icons =================
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeEditOutlinedIcon from "@mui/icons-material/ModeEditOutlined";
// =======================

const Task = ({title,details}) => {
  return (
    <>
      <Card
        sx={{
          backgroundColor: "#123122",
          color: "#fff",
          margin:"10px"
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                gutterBottom
                variant="h5"
                style={{ textAlign: "left", marginLeft: "8px", fontWeight:"400"}}
              >
                {title}
              </Typography>
              <Typography
                gutterBottom
                variant="h6"
                style={{ textAlign: "left", marginLeft: "8px", fontWeight:"100" , fontSize:"14px"}}
              >
                {details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <IconButton className="iconButton">
                <CheckIcon
                  style={{
                    color: "#17aa17ff",
                    background: "white",
                    border: "solid #17aa17ff 3px",
                    borderRadius: "50%",
                    padding: 2,
                  }}
                />
              </IconButton>
              <IconButton className="iconButton">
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
              <IconButton className="iconButton">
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
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Task;
