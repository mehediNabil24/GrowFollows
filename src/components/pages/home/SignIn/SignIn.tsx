"use client";

import { useForm } from "react-hook-form";
import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaUser,
  FaLock,
} from "react-icons/fa";
import { Sign } from "crypto";

type LoginForm = {
  username: string;
  password: string;
  remember: boolean;
};

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log("Login Data:", data);
  };

  return (
    <section className="  relative overflow-hidden py-16">
      {/* Social Media Icons */}
     <div className="absolute left-[25px] top-[35%] flex flex-col gap-[10px] z-50">
  <a
    href="https://www.instagram.com/growfollows_official/"
    target="_blank"
    className="flex h-[50px] w-[50px] items-center justify-center rounded-[60px] text-white text-[25px]
               bg-gradient-to-r from-[#CD36E7] to-[#7D19AF] transition-transform duration-500 hover:scale-105"
  >
    <FaInstagram />
  </a>
  <a
    href="https://www.youtube.com/@GrowFollows"
    target="_blank"
    className="flex h-[50px] w-[50px] items-center justify-center rounded-[60px] text-white text-[25px]
               bg-gradient-to-r from-[#CD36E7] to-[#7D19AF] transition-transform duration-500 hover:scale-105"
  >
    <FaYoutube />
  </a>
  <a
    href="https://www.linkedin.com/company/106047937"
    target="_blank"
    className="flex h-[50px] w-[50px] items-center justify-center rounded-[60px] text-white text-[25px]
               bg-gradient-to-r from-[#CD36E7] to-[#7D19AF] transition-transform duration-500 hover:scale-105"
  >
    <FaLinkedin />
  </a>
</div>


      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            {/* Label */}
            <div className="col-sm-6">
                <span className="title-label">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="27"
                height="28"
                viewBox="0 0 27 28"
                fill="none"
              >
                <path
                  d="M19.1258 1.85928L20.6094 4.64122L23.3913 6.12491L20.6094 7.60861L19.1258 10.3905L17.642 7.60861L14.8601 6.12491L17.642 4.64122L19.1258 1.85928ZM9.00073 5.37491L12.0007 10.9999L17.6257 13.9999L12.0007 16.9999L9.00073 22.6249L6.00073 16.9999L0.375732 13.9999L6.00073 10.9999L9.00073 5.37491ZM22.1257 18.875L20.2508 15.3593L18.3757 18.875L14.8601 20.7499L18.3757 22.6249L20.2508 26.1406L22.1257 22.6249L25.6413 20.7499L22.1257 18.875Z"
                  fill="url(#paint0_linear_3_234)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_3_234"
                    x1="1"
                    y1="13.5"
                    x2="26"
                    y2="13.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#CD36E7" />
                    <stop offset="1" stop-color="#7D19AF" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="title-label-txt">Growfollows - #1</span>
            </span>
            </div>

            {/* Title */}
              <h1 className="main-title">
          Cheap <br/>
          <span className="text-gradient">
            SMM Panel
          </span>
        </h1>
             <p className="text-white text-lg"> Feel like you need to grow your social media online? Then,  meet Growfollows which is a trusted and cheap SMM Panel with 5 years of  success. We also boosted
          growth in followers, likes, and views  effectively. Start your journey with our SMM panel!</p>

           

             <h4 className="banner_info_text">
          ✅  5 years on the market and <strong> orders</strong> processed successfully untill now.
        </h4>

     

          </div>

        
      {/* RIGHT IMAGE */}
<div className="w-full flex justify-center">
  <Image
    src="https://i.23robo.info/projects/growfollows/img/top-sec-img.webp"
    alt="Growfollows"
    width={600}
    height={600}
    className="h-auto w-full max-w-[600px]"
    style={{ objectFit: 'contain' }}
    priority
  />
</div>


        </div>
      </div>
    </section>
  );
};

export default SignIn;
