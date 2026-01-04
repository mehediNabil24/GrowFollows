// components/SocialSection.jsx
import React from "react";

const socials = [
  {
    name: "Facebook",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="13"
        height="24"
        viewBox="0 0 13 24"
        fill="none"
      >
        <g clipPath="url(#clip0_3_512)">
          <path
            d="M8.60727 24V13.4998H12.1481L12.8218 9.1564H8.60727V6.33764C8.60727 5.14917 9.19582 3.99102 11.0836 3.99102H13V0.293327C13 0.293327 11.2608 0 9.59823 0C6.1272 0 3.85865 2.07995 3.85865 5.84615V9.15692H0V13.5004H3.85865V24.0005L8.60727 24Z"
            fill="url(#paint0_linear_3_512)"
          />
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_3_512"
            x1="16.5205"
            y1="20.1471"
            x2="0.0276171"
            y2="3.46705"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1677F1" />
            <stop offset="0.1753" stopColor="#186EE9" />
            <stop offset="0.4604" stopColor="#1677F1" />
            <stop offset="0.8179" stopColor="#3785E7" />
            <stop offset="1" stopColor="#3785E7" />
          </linearGradient>
          <clipPath id="clip0_3_512">
            <rect width="13" height="24" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Instagram",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        viewBox="0 0 25 25"
        fill="none"
      >
        <path
          d="M19.0549 4.53174C18.248 4.53174 17.5943 5.18541 17.5943 5.9923C17.5943 6.7992 18.2486 7.45345 19.0549 7.45345C19.8618 7.45345 20.5154 6.7992 20.5154 5.9923C20.516 5.18599 19.8618 4.53174 19.0549 4.53174Z"
          fill="url(#paint0_linear_1_517)"
        />
        {/* Other Instagram paths can be added here */}
      </svg>
    ),
  },
  {
    name: "Twitter (X)",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="21"
        height="22"
        viewBox="0 0 21 22"
        fill="none"
      >
        <path
          d="M12.4975 9.31553L20.3152 0H18.4627L11.6748 8.08845L6.25345 0H0L8.19837 12.2313L0 22H1.85253L9.02113 13.4578L14.7465 22H21L12.4975 9.31553ZM9.96026 12.3392L9.12931 11.1211L2.51975 1.4297H5.3652L10.6994 9.25139L11.5298 10.4695L18.4633 20.6362H15.6178L9.96026 12.3392Z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    name: "Youtube",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="34"
        height="23"
        viewBox="0 0 34 23"
        fill="none"
      >
        <path
          d="M34 7.2103C34 3.22813 30.6595 0 26.5388 0H7.46118C3.34045 0 0 3.22813 0 7.2103V15.7897C0 19.7719 3.34045 23 7.46118 23H26.5388C30.6595 23 34 19.7719 34 15.7897V7.2103ZM22.7798 12.1425L14.2248 16.2331C13.8897 16.4082 12.7498 16.1733 12.7498 15.805V7.40906C12.7498 7.03587 13.899 6.80166 14.2341 6.98652L22.4231 11.2926C22.7669 11.4809 23.1272 11.9611 22.7798 12.1425Z"
          fill="url(#paint0_linear_1_522)"
        />
      </svg>
    ),
  },
  {
    name: "Tiktok",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="27"
        viewBox="0 0 23 27"
        fill="none"
      >
        <path
          opacity="0.8"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.1242 9.90174C18.7799 11.0847 20.8087 11.7812 23 11.7812V7.56683C22.5854 7.56683 22.1719 7.52385 21.7662 7.4379V10.755C19.5755 10.755 17.5472 10.059 15.8905 8.87606V17.4756C15.8905 21.7775 12.4015 25.2649 8.09696 25.2649C6.49109 25.2649 4.99843 24.7796 3.75839 23.9473C5.17349 25.3939 7.14728 26.2912 9.33071 26.2912C13.6352 26.2912 17.1247 22.8037 17.1247 18.5018L17.1242 9.90174Z"
          fill="#FF1753"
        />
      </svg>
    ),
  },
];

const SocialSection = () => {
  return (
    <section className="relative bg-[#0C040E] border-t border-b border-[#CD36E7] py-10 overflow-hidden">
      {/* Top blur */}
      <div className="absolute top-[-20px] w-full h-5 bg-[#CD36E7]/70 blur-[15.8px]"></div>
      {/* Bottom blur */}
      <div className="absolute bottom-[-20px] w-full h-5 bg-[#CD36E7]/70 blur-[15.8px]"></div>

      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center gap-4">
          {socials.map((social, index) => (
            <div
              key={index}
              className="flex social-slide justify-between items-center "
            >
              <span className="text-white font-semibold mr-3">
                {social.name}
              </span>
              <span className="w-6 h-6">{social.svg}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
