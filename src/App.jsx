import { Button } from "@mui/material";
import "./App.css";
// import LoginPage from "./pages/LoginPage";
// import SignUpPage from "./pages/SignUpPage";
// import AboutPage from "./pages/coomonPages/AboutPage";
import HomePage from "./pages/student/HomePage";
import RaiseCompliant from "./pages/student/RaiseCompliant";

function App() {
  return (
    <div className="font-mono">
      {/* <LoginPage />
      <SignUpPage />
      <AboutPage /> */}
      {/* <HomePage /> */}
      <RaiseCompliant />
    </div>
  );
}

export default App;
