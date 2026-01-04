"use client";

import Navbar from "@/components/shared/Navbar/Navbar";
import SignIn from "../SignIn/SignIn";



const TopSection = () => {
  return (
    <header
      className="relative bg-cover bg-bottom bg-no-repeat"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.78), rgba(0,0,0,0.78)), url('https://i.23robo.info/projects/growfollows/img/top-bg.webp') center bottom / cover no-repeat`,
      }}
    >
       <div className="absolute inset-0 bg-black/30"></div>
      {/* Content */}
      <div className="relative  z-10 scroll-smooth">
        <Navbar />
        <SignIn />
      </div>
    </header>
  );
};

export default TopSection;
