import React from "react";
import Modal from "@mui/material/Modal";
import CreateNewShorten from "./CreateNewShorten";
import Backdrop from '@mui/material/Backdrop';

const ShortenPopUp = ({ open, setOpen, refetch }) => {
  const handleClose = () => setOpen(false);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
          sx: { backdropFilter: 'blur(4px)', backgroundColor: 'rgba(15, 23, 42, 0.4)' }
        },
      }}
    >
      <div className="flex justify-center items-center h-full w-full p-4 outline-none">
        <CreateNewShorten setOpen={setOpen} refetch={refetch}/>
      </div>
    </Modal>
  );
};

export default ShortenPopUp;