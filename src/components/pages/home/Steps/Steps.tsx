"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WorkSteps() {
  const steps = [
    {
      num: "01",
      title: "Sign Up for Free",
      text: "Make a free account in minutes to log in. And, it just needs quick access to our cheap SMM panel services.",
    },
    {
      num: "02",
      title: "Discover Our Services",
      text: "Find the affordable SMM panel from the list. Then, you can pick one service that matches your goals.",
    },
    {
      num: "03",
      title: "Add Funds Easily",
      text: "Securely insert details and funds into your account using safe payment options.",
    },
    {
      num: "04",
      title: "Place Orders & Relax",
      text: "Once you select your service, you need to place an order and track it in real time.",
    },
  ];

  return (
    <section id="steps" className="relative py-20 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(139,_92,_246,_0.1)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxMzksMTkyLDI0NiwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3 lg:sticky lg:top-8 lg:self-start">
            <div className="inline-flex items-center gap-2 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="27"
                height="28"
                viewBox="0 0 27 28"
                fill="none"
                className="w-6 h-6"
              >
                <path
                  d="M19.1258 1.85928L20.6094 4.64122L23.3913 6.12491L20.6094 7.60861L19.1258 10.3905L17.642 7.60861L14.8601 6.12491L17.642 4.64122L19.1258 1.85928ZM9.00073 5.37491L12.0007 10.9999L17.6257 13.9999L12.0007 16.9999L9.00073 22.6249L6.00073 16.9999L0.375732 13.9999L6.00073 10.9999L9.00073 5.37491ZM22.1257 18.875L20.2508 15.3593L18.3757 18.875L14.8601 20.7499L18.3757 22.6249L20.2508 26.1406L22.1257 22.6249L25.6413 20.7499L22.1257 18.875Z"
                  fill="url(#paint0_linear_sparkles)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_sparkles"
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
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-600">
                Our Work Process
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold mb-8 leading-tight">
              Four Steps to Rise on{" "}
              <span className="text-gray-400">Social Media</span> with Growfollows
            </h2>

            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white font-bold shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all duration-300"
            >
              <span>Register</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:w-2/3 relative">
            {/* Vertical connecting line */}
            <div className="absolute left-[23px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-fuchsia-600 via-purple-600 to-fuchsia-600 opacity-30 hidden md:block" />
            
            <ul className="space-y-8">
              {steps.map((step, index) => (
                <li key={step.num} className="relative">
                  <div className="flex gap-6 group">
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fuchsia-600 to-purple-700 flex items-center justify-center font-bold text-lg shadow-lg shadow-purple-500/50 group-hover:shadow-purple-500/80 transition-all duration-300 relative z-10">
                        {step.num}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600 to-purple-700 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                    </div>

                    <div className="flex-1 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 group-hover:translate-x-2">
                      <h2 className="text-xl font-semibold mb-3 text-white">
                        {step.title}
                      </h2>
                      <p className="text-gray-400 leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
