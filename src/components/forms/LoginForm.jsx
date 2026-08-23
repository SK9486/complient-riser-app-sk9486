import { Button, Link, TextField } from "@mui/material";
import React from "react";

function LoginForm() {
  return (
    <div className="place-content-center w-1/2 flex flex-col gap-10">
      <h1 className="text-4xl">Welcome Back</h1>
      <p>Report it. Track it. Get it resolved.</p>
      <form className="flex flex-col gap-3">
        <TextField
          helperText="Please enter your register number"
          label="Register Number"
          type="number"
        />
        <TextField
          helperText="Please enter your Password"
          label="Password"
          type="password"
        />
        <Button variant="contained">LOGIN</Button>
        <Link href="#" underline="hover">
          New to our app?
        </Link>
      </form>
    </div>
  );
}

export default LoginForm;
