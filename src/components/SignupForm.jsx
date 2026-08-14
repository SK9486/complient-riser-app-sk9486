import { Button, Link, MenuItem, TextField } from "@mui/material";
import React, { useState } from "react";

function SignupForm() {
  const [isHostler, setIsHostler] = useState(false);
  return (
    <div className="place-content-center w-1/2 flex flex-col gap-10">
      <h1 className="text-4xl">Welcome aboard! 👋</h1>
      <p>Report it. Track it. Get it resolved.</p>
      <form className="flex flex-col gap-2">
        <TextField
          helperText="Please enter your Register Number"
          label="Register Number"
          type="number"
        />
        <TextField
          helperText="Please enter your Name"
          label="Name"
          type="text"
        />
        <TextField
          helperText="Please enter your Password"
          label="Password"
          type="password"
        />
        <TextField
          helperText="Please select your Collage "
          label="Collage"
          select
          defaultValue="RMD"
        >
          <MenuItem key="RMD" value="RMD">
            R.M.D. Engineering College
          </MenuItem>
          <MenuItem key="RMD" value="RMK">
            R.M.K. Engineering College
          </MenuItem>
          <MenuItem key="RMD" value="RMKCET">
            R.M.K. College of Engineering and Technology (RMKCET)
          </MenuItem>
        </TextField>
        <TextField
          helperText="Are you a day scholar or a hosteller"
          label="Accommodation"
          onChange={(e) => setIsHostler(e.target.value === "hosteller")}
          select
        >
          <MenuItem key="day scholar" value="day scholar">
            Day Scholar
          </MenuItem>
          <MenuItem key="hosteller" value="hosteller">
            Hosteller
          </MenuItem>
        </TextField>
        {isHostler ? (
          <>
            <TextField
              label="Hostel"
              helperText="Please select your hostel"
              select
            >
              <MenuItem value="hostel-a">Hostel A</MenuItem>
              <MenuItem value="hostel-b">Hostel B</MenuItem>
            </TextField>

            <TextField
              label="Room Number"
              helperText="Please enter your room number"
              type="text"
            />
          </>
        ) : (
          <>
            <TextField
              label="Bus Number"
              helperText="Please enter you bus no"
            />
            <TextField
              label="Bus Route"
              helperText="Please select your bus route"
              select
            >
              <MenuItem value="tiruvallur">Tiruvallur</MenuItem>
              <MenuItem value="manavalan-nagar">Manavalan Nagar</MenuItem>
              <MenuItem value="ekadu">Ekadu</MenuItem>
              <MenuItem value="thamaraipakkam">Thamaraipakkam</MenuItem>
              <MenuItem value="periyapalayam">Periyapalayam</MenuItem>
              <MenuItem value="arani">Arani</MenuItem>
              <MenuItem value="kavaraipettai">Kavaraipettai</MenuItem>
              <MenuItem value="panjetty">Panjetty</MenuItem>
              <MenuItem value="ponneri">Ponneri</MenuItem>
              <MenuItem value="gummidipoondi">Gummidipoondi</MenuItem>
            </TextField>

            <TextField
              label="Boarding point"
              helperText="Enter you boarding point address"
            />
          </>
        )}
        <Button variant="contained">SIGN UP</Button>
        <Link href="#" underline="hover">
          Already have an account?
        </Link>
      </form>
    </div>
  );
}

export default SignupForm;
