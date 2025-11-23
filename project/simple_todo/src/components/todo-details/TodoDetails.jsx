import { Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import React, { Fragment } from "react";

const TodoDetails = ({
  openDialoge,
  todoDetails,
  setOpenDialoge,
  setTodoDetails,
}) => {
  return (
    <Fragment>
      <Dialog open={openDialoge} onClose={() => setOpenDialoge(false)}>
        <DialogTitle>{todoDetails?.todo}</DialogTitle>
        <DialogActions>
          <Button
            onClick={() => {
              setTodoDetails(null);
              setOpenDialoge(false);
            }}
          >
            close
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
};

export default TodoDetails;
