import React from "react";
import homepageAvatar from "../../assets/student_home_avatar.png";
import { Button, Chip, Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CampaignIcon from "@mui/icons-material/Campaign";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import CrisisAlertIcon from "@mui/icons-material/CrisisAlert";
import NavigationIcon from "@mui/icons-material/Navigation";
import GroupsIcon from "@mui/icons-material/Groups";
import PsychologyIcon from "@mui/icons-material/Psychology";
import HomeIcon from "@mui/icons-material/Home";
function HomePage() {
  return (
    <div className="flex justify-center items-center h-screen ml-2">
      <div className="w-2/3">
        <h1 className="text-6xl font-extrabold mb-5">Hello Santhosh Kumar V</h1>

        <h3 className="text-3xl mb-5 font-bold">
          3rd year, Computer Science and Business Systems department, RMD
          Engineerig Collage
        </h3>
        <div className="flex gap-3 mb-5">
          <Chip
            icon={<GroupsIcon />}
            color="primary"
            size="medium"
            label="Student"
          />
          <Chip
            icon={<HomeIcon />}
            color="secondary"
            size="medium"
            label="Hosteler"
          />
          <Chip
            icon={<PsychologyIcon />}
            color="warning"
            size="medium"
            label="Creator"
          />
        </div>
        <p className="text-3xl">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam fuga
          fugiat tenetur cum labore laboriosam temporibus natus, quibusdam
          doloribus quo culpa magni corrupti numquam quia eum repellendus
          architecto ducimus, eius rerum sapiente facilis ipsum. Fugit,
          praesentium molestiae eaque unde officiis voluptatum dignissimos
          voluptatem consequatur. Ea at dolorum quae unde illum.
        </p>
        <div className="flex flex-row gap-4 mt-8">
          <Fab variant="extended" color="error" size="large">
            <PriorityHighIcon sx={{ mr: 2 }} />
            RAISE COMPLIANT
          </Fab>
          <Fab variant="extended" color="primary">
            <CrisisAlertIcon sx={{ mr: 2 }} />
            COMPLAINTS
          </Fab>
          <Fab variant="extended" color="secondary">
            <CampaignIcon sx={{ mr: 2 }} />
            ANNOUNCEMENTS
          </Fab>
        </div>
      </div>
      <div>
        <img src={homepageAvatar} />
      </div>
    </div>
  );
}

export default HomePage;
