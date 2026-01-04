// components/SMMPanelTabs.jsx
"use client";

import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaTelegramPlane, FaYoutube, FaTiktok, FaSpotify } from "react-icons/fa";

const tabs = [
  { id: "facebook", label: "Facebook", icon: <FaFacebookF /> },
  { id: "instagram", label: "Instagram", icon: <FaInstagram /> },
  { id: "twitter", label: "Twitter / X", icon: <FaTwitter /> },
  { id: "telegram", label: "Telegram", icon: <FaTelegramPlane /> },
  { id: "youtube", label: "YouTube", icon: <FaYoutube /> },
  { id: "tiktok", label: "Tiktok", icon: <FaTiktok /> },
  { id: "spotify", label: "Spotify", icon: <FaSpotify /> },
];

export default function AffordableSection() {
  const [activeTab, setActiveTab] = useState("facebook");

  return (
    <section className="py-16 bg-black text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2">Our Affordable SMM Panel Services</h2>
        <p className="text-gray-300 mb-8">
          As the best SMM service provider, we offer some of the cheapest solutions to help you and your businesses grow online.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
  key={tab.id}
  onClick={() => setActiveTab(tab.id)}
  className={`group/btn relative inline-flex items-center gap-2 px-6 py-3 rounded-full 
    bg-gradient-to-r from-[#d946ef] to-[#7c3aed] text-white font-bold text-sm 
    shadow-[0_0_10px_rgba(217,70,239,0.3)] 
    hover:shadow-[0_0_20px_rgba(217,70,239,0.7), 0_0_30px_rgba(124,58,237,0.6)] 
    hover:scale-105 transition-all duration-300`}
>
  <span className="text-lg">{tab.icon}</span>
  <span>{tab.label}</span>
</button>

            );
          })}
        </div>
      </div>
    </section>
  );
}
