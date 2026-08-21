import React from "react";
import AboutPage from "./coomonPages/AboutPage";
import SignupForm from "../components/SignupForm";
import signUpImage from "../assets/sign-up.png";
function SignUpPage() {
  return (
    <div className="grid grid-cols-2 w-full min-h-screen">
      <div className="flex items-center justify-center">
        <img src={signUpImage} />
      </div>
      <SignupForm />
    </div>
  );
}

export default SignUpPage;
