import { Button, MenuItem, TextareaAutosize, TextField } from "@mui/material";
import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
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
function ComplientForm() {
  const [isOtherSelected, setIsOtherselected] = useState(false);
  return (
    <>
      <form>
        <TextField
          helperText="Briefly describe the issue"
          label="Complaint Title"
        />
        <TextField
          label="Category"
          helperText="Select the type of issue"
          select
          onChange={(e) => setIsOtherselected(e.target.value === "Other")}
        >
          <MenuItem key="Infrastructure" value="Infrastructure">
            Infrastructure
          </MenuItem>
          <MenuItem key="Electrical" value="Electrical">
            Electrical
          </MenuItem>
          <MenuItem key="Internet" value="Internet">
            Internet
          </MenuItem>
          <MenuItem key="Hostel" value="Hostel">
            Hostel
          </MenuItem>
          <MenuItem key="Academic" value="Academic">
            Academic
          </MenuItem>
          <MenuItem key="Cleanliness" value="Cleanliness">
            Cleanliness
          </MenuItem>
          <MenuItem key="Other" value="Other">
            Other
          </MenuItem>
        </TextField>
        {isOtherSelected && (
          <TextField
            helperText="Example: Transportation / Security / Food Services"
            label="Mention the type of issue"
          />
        )}
        <TextField
          label="Where is the problem?"
          helperText="Example: CSE Block, 2nd Floor"
        />
        <TextField
          multiline
          rows={10}
          placeholder="Example: The AC in Room 204 has not been working for the past three days. The room becomes very uncomfortable during afternoon classes."
          helperText="Describe the Problem"
          label="Explain the issue clearly and provide any useful details."
        />
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<AddPhotoAlternateIcon />}
        >
          Upload Image
          <VisuallyHiddenInput
            type="image"
            onChange={(event) => console.log(event.target.files)}
            multiple
          />
        </Button>
        <Button color="primary" variant="contained">
          Submit Complaint
        </Button>
        <Button color="error" variant="contained">
          Cancel
        </Button>
      </form>
    </>
  );
}

export default ComplientForm;
