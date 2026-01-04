'use client';
import Image from "next/image";


export default function Grow() {
  return (
    <section id="grow" className=" grow bg-[rgb(11,11,20)] py-[100px]">
      <div className="container mx-auto px-4">
        <div className="text-center">
          {/* Label with SVG */}
          <div className="flex items-center justify-center">
          <span className="title-label inline-flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="28"
              viewBox="0 0 27 28"
              fill="none"
              className="mr-2"
            >
              <path
                d="M19.1258 1.85928L20.6094 4.64122L23.3913 6.12491L20.6094 7.60861L19.1258 10.3905L17.642 7.60861L14.8601 6.12491L17.642 4.64122L19.1258 1.85928ZM9.00073 5.37491L12.0007 10.9999L17.6257 13.9999L12.0007 16.9999L9.00073 22.6249L6.00073 16.9999L0.375732 13.9999L6.00073 10.9999L9.00073 5.37491ZM22.1257 18.875L20.2508 15.3593L18.3757 18.875L14.8601 20.7499L18.3757 22.6249L20.2508 26.1406L22.1257 22.6249L25.6413 20.7499L22.1257 18.875Z"
                fill="url(#paint0_linear_3_234)"
              ></path>
              <defs>
                <linearGradient
                  id="paint0_linear_3_234"
                  x1="1"
                  y1="13.5"
                  x2="26"
                  y2="13.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#CD36E7" />
                  <stop offset="1" stopColor="#7D19AF" />
                </linearGradient>
              </defs>
            </svg>
            <h4 className="title-label-txt  text-purple-400 font-medium text-lg">
              You have all the control
            </h4>
          </span>
          </div>

          {/* Title */}
          <h2 className="title text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Order Now on Grow Smm & <br />Get your own statistics
          </h2>

          {/* Description */}
          <p className="txt text-gray-300 max-w-3xl mx-auto mb-8">
            You can have as much access and interaction as you want. You can choose
            the number of interactions according to your <br />
            content, so you can grow organically. Remember, everything is poison, it
            is the dose that determines the poison.
          </p>

          {/* Image */}
          <div className="grow-img-wrap relative mx-auto w-full max-w-3xl">
            <Image
              src="/grow-img.webp"
              width={900}
              height={900}
              alt="Growfollows Best Smm Panel"
              title="Growfollows Best Smm Panel"
              className="grow-img rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
