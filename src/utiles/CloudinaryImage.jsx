import React, { useEffect, useState } from "react";
import studentImage from "../assets/student_home_avatar.png";
import ImageUploadButton from "../components/buttons/ImageUploadButton";
import CloseIcon from "@mui/icons-material/Close";
import { Box, IconButton } from "@mui/material";
function CloudinaryImage() {
  const [imgFile, setImgFile] = useState(null);
  async function handleUpload(setIsLoading, file, setImgUrl) {
    if (!file) {
      throw new Error("file not found");
    }
    const formData = new FormData();
    const imageResponse = await fetch(studentImage);
    const imageBlob = await imageResponse.blob();
    formData.append("file", imageBlob);
    formData.append("upload_preset", "complient-app");
    try {
      setIsLoading(true);
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/h2te7rde/image/upload",
        {
          method: "POST",
          body: formData,
        },
      );
      if (!response.ok) {
        throw new Error("response failed");
      }
      const res_json = await response.json();
      const img_url = res_json.secure_url;
      setImgUrl(img_url);
      console.log(res_json);
      console.log(img_url);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }
  // useEffect(() => {
  //   handleUpload();
  // }, []);
  return (
    <>
      {/* <h1>Cloundanary Images</h1> */}
      <ImageUploadButton setImgFile={setImgFile} imgFile={imgFile} />
      {imgFile && (
        <>
          <h1>IMG UPLODED HERE </h1>
          <Box sx={{ position: "relative", width: 200, height: 200 }}>
            <img src={URL.createObjectURL(imgFile)} height={200} width={200} />
            <IconButton
              sx={{
                position: "absolute",
                top: 0,
                right: 0,
              }}
              onClick={(e) => {
                setImgFile(null);
              }}
            >
              <CloseIcon color="error" />
            </IconButton>
          </Box>
        </>
      )}
    </>
  );
}

export default CloudinaryImage;
