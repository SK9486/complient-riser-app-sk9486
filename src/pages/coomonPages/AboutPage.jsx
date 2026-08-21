import { Link } from "@mui/material";
import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
function AboutPage() {
  return (
    <div className="flex flex-col gap-5 m-2.5">
      <div>
        <h1 className="text-4xl">About the Developer</h1>
        <h3 className="text-1xl mt-2.5">Why I Built This</h3>
        <p className=" mt-2.5">
          This project started with a small problem I faced in my hostel. One
          day, the hanger used for hanging clothes got broken. I reported it to
          the hostel warden and waited for almost 4 days, but there was no
          update. I understood that the wardens also have a lot of work, and
          maybe this was just a small complaint among many others. So instead of
          just complaining again, I started thinking: "Why not make a simple
          system to record complaints digitally instead of writing everything
          manually?" That's how I got the idea for this project. I wanted to
          create something that could make it easier for students to submit
          complaints and for the hostel staff to record, organize, and track
          them. A small hostel problem → a software project idea.
        </p>
      </div>
      <div className="mt-2.5">
        <h3>About me </h3>
        <p className="mt-2.5">
          I'm a student who is curious about trying new things and understanding
          how they work. Software development is one of the things I'm really
          interested in, but I don't want to limit myself to just one area. I'm
          also exploring cybersecurity, computer networks, and other areas of
          technology. Every time I learn something new, it makes me curious to
          explore the next thing. I don't have any complicated reason behind it
          — I'm simply passionate about technology, and that curiosity keeps
          pushing me to learn, build, and try something different.
        </p>
      </div>
      <div>
        <div className="flex flex-col gap-1.5">
          <p>Connect with me</p>
          <Link href="#">
            <GitHubIcon fontSize="large" />
            <p>@SK9486</p>
          </Link>
          <Link href="#">
            <LinkedInIcon fontSize="large" />
            <p>@santhosh-kumar-v-a43621367</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
