import React from "react";
import loginImage from "../assets/login.png";
import LoginForm from "../components/LoginForm";

function LoginPage() {
  return (
    <div className="grid grid-cols-2 w-full min-h-screen">
      <div className="flex items-center justify-center">
        <img className="w-5xl" src={loginImage} alt="Login illustration" />
      </div>

      <LoginForm />
    </div>
  );
}

export default LoginPage;
