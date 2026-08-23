import { Button, MenuItem, TextareaAutosize, TextField } from "@mui/material";
import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import ImageUploadButton from "../buttons/ImageUploadButton";
import { fast } from "@cloudinary/url-gen/qualifiers/FontAntialias";
import CloudinaryImage from "../../utiles/CloudinaryImage";

function ComplientForm() {
  const [isOtherSelected, setIsOtherselected] = useState(false);

  // image uploading and dislaying
  const [imgUrl, setImgUrl] = useState();
  return (
    <div className="ml-5">
      <form>
        <div className="w-3xl flex flex-col gap-8">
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
        </div>
        <div className="flex gap-2 mt-4">
          <CloudinaryImage />
          <Button color="primary" variant="contained">
            Submit Complaint
          </Button>
          <Button color="error" variant="contained">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default ComplientForm;
