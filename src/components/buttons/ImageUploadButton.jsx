import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useState } from "react";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

function ImageUploadButton({ setImgFile, imgFile }) {
  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
      disabled={imgFile}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        accept="image/*"
        onChange={(e) => {
          e.preventDefault();
          setImgFile(e.target.files[0]);
        }}
      />
    </Button>
  );
}

export default ImageUploadButton;
