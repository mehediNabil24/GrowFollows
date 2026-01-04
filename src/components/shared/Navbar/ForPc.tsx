"use client";

import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa";

const ForPc = () => {
  return (
    <nav className="bg-transparent">
      <div className="container hidden lg:flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center w-48">
          <Image
            src="https://storage.perfectcdn.com/770smr/5u7ej7xfw7gozesh.png"
            alt="Growfollows"
            width={180}
            height={60}
            className="object-contain"
            priority
          />
        </Link>

        {/* Center Menu */}
        <ul className="flex items-center">
          {[
            { name: "Sign in", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: "How it works", href: "/how-it-works" },
            { name: "Our Story", href: "/story" },
           
          ].map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="px-4 py-[11.5px] text-[14px] font-normal text-white transition hover:text-[#CD36E7]"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Register Button */}
        <Link
          href="/signup"
          className="group relative flex items-center justify-center rounded-full border border-white/60 
                     bg-[linear-gradient(180deg,#CD36E7_0%,#7D19AF_100%)] 
                     shadow-[inset_0px_8px_7.3px_rgba(255,255,255,0.21)]
                     transition hover:shadow-[-1px_8px_15.3px_rgba(205,54,231,0.47),inset_0px_8px_7.3px_rgba(255,255,255,0.21)]"
        >
          {/* Inner layer */}
          <div
            className="flex items-center gap-2 px-4 py-[11.5px] text-[14px] font-normal text-white"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 6px)",
            }}
          >
            <FaUser size={14} />
            <span>Register</span>
          </div>

          {/* Hover dots glow */}
          <span
            className="absolute -bottom-3 left-0 right-0 h-5 opacity-0 
                       bg-[radial-gradient(circle,rgba(205,54,231,0.6)_1px,transparent_1px)] 
                       bg-[length:8px_8px]
                       transition group-hover:opacity-100"
          />
        </Link>
      </div>
    </nav>
  );
};

export default ForPc;
