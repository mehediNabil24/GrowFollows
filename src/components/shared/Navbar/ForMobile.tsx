"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Drawer, Space } from "antd";
import { IoMenu, IoClose } from "react-icons/io5";
import { FaUser } from "react-icons/fa";

const ForMobile = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Sign in", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "How it works", href: "/how-it-works" },
    { name: "Our Story", href: "/story" },
  ];

  return (
    <div className="flex justify-between items-center px-4 lg:hidden py-4 bg-transparent">
      {/* Logo */}
      <Link href="/" className="flex items-center w-40">
        <Image
          src="https://storage.perfectcdn.com/770smr/5u7ej7xfw7gozesh.png"
          alt="Growfollows"
          width={160}
          height={50}
          className="object-contain"
          priority
        />
      </Link>

      {/* Drawer Button */}
      <button onClick={() => setOpen(true)}>
        <IoMenu size={28} className="text-white" />
      </button>

      {/* Drawer */}
      <Drawer
        title={null}
        placement="left"
        width="85%"
        open={open}
        onClose={() => setOpen(false)}
        closeIcon={false}
        bodyStyle={{ padding: 0, backgroundColor: "#000" }}
      >
        <div className="flex flex-col h-full  text-white">
          {/* Close Button */}
          <div className="flex justify-end p-4">
            <button onClick={() => setOpen(false)}>
              <IoClose size={28} className="text-white hover:text-red-500" />
            </button>
          </div>

          {/* Menu Links */}
          <ul className="flex flex-col items-start px-6 space-y-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-white text-lg hover:text-[#CD36E7] transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {/* Register Button */}
            <li className="mt-4 w-full">
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="group relative flex items-center justify-center w-full rounded-full border border-white/60 
                           bg-[linear-gradient(180deg,#CD36E7_0%,#7D19AF_100%)] 
                           shadow-[inset_0px_8px_7.3px_rgba(255,255,255,0.21)]
                           px-4 py-3 transition hover:shadow-[-1px_8px_15.3px_rgba(205,54,231,0.47),inset_0px_8px_7.3px_rgba(255,255,255,0.21)]"
              >
                <div
                  className="flex items-center gap-2 text-white text-base font-medium"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 6px)",
                  }}
                >
                  <FaUser size={16} />
                  <span>Register</span>
                </div>
                <span
                  className="absolute -bottom-3 left-0 right-0 h-5 opacity-0 
                             bg-[radial-gradient(circle,rgba(205,54,231,0.6)_1px,transparent_1px)] 
                             bg-[length:8px_8px]
                             transition group-hover:opacity-100"
                />
              </Link>
            </li>
          </ul>
        </div>
      </Drawer>
    </div>
  );
};

export default ForMobile;
