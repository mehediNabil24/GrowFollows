import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, Youtube, Send, Instagram, Linkedin, ChevronRight, Facebook, Twitter, Music } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-[rgb(11,11,20)] text-white overflow-hidden py-12 md:py-20">
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/attachments-gen-images-public-dark-cosmic-mountain-landscape-with-stars-and-deep.jpg')",
        }}
      />
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-[#0b0b14] via-[#0b0b14]/80 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* COMPANY INFO */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="https://storage.perfectcdn.com/770smr/5u7ej7xfw7gozesh.png"
                alt="Growfollows"
                width={180}
                height={60}
                className="h-auto w-44"
              />
            </Link>

            <div className="space-y-2 text-sm text-gray-300">
              <p>
                <span className="font-bold text-white">Company:</span> GROWFOLLOWS LTD
              </p>
              <p>
                <span className="font-bold text-white">Company Registration Number:</span> 16165439
              </p>
              <p>
                <span className="font-bold text-white">Address:</span> Unit 4, Storm 12 Plaza Shopping Centre, 54 St
                Mary's Rd, Southampton, United Kingdom, SO14 0BH
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">support@growfollows.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+44 7380 800689</span>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-white font-bold mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[Youtube, Send, Instagram, Linkedin].map((Icon, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-purple-600 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2">
            <h2 className="bg-gradient-to-r from-purple-600 to-fuchsia-500 rounded-lg py-2 px-6 inline-block text-white font-bold mb-6 w-full text-center lg:text-left">
              Quick Link
            </h2>
            <ul className="space-y-4 text-sm text-gray-400">
              {["Home", "Services", "Blog", "Api", "Terms", "Faqs"].map((link) => (
                <li
                  key={link}
                  className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-purple-500" />
                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div className="lg:col-span-3">
            <h2 className="bg-gradient-to-r from-purple-600 to-fuchsia-500 rounded-lg py-2 px-6 inline-block text-white font-bold mb-6 w-full text-center lg:text-left">
              Services
            </h2>
            <ul className="space-y-4 text-sm text-gray-400">
              {[
                { name: "Facebook SMM Panel", icon: Facebook },
                { name: "Instagram SMM Panel", icon: Instagram },
                { name: "Twitter (X) SMM Panel", icon: Twitter },
                { name: "Youtube SMM Panel", icon: Youtube },
                { name: "Spotify SMM Panel", icon: Music },
                { name: "Tiktok SMM Panel", icon: Music },
              ].map((service) => (
                <li
                  key={service.name}
                  className="flex items-center gap-3 group cursor-pointer hover:text-white transition-colors"
                >
                  <div className="w-6 h-6 rounded bg-purple-600/20 flex items-center justify-center">
                    <service.icon className="w-3 h-3 text-purple-500" />
                  </div>
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICE AREA */}
          <div className="lg:col-span-3">
            <h2 className="bg-gradient-to-r from-purple-600 to-fuchsia-500 rounded-lg py-2 px-6 inline-block text-white font-bold mb-6 w-full text-center lg:text-left">
              Our Service Area
            </h2>
            <ul className="space-y-3 text-sm text-gray-400">
              {["Vietnam", "UK", "Thailand", "Pakistan", "Nigeria", "Indonesia", "India", "Egypt", "Brazil"].map(
                (area) => (
                  <li key={area} className="flex items-center gap-2 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-purple-500" />
                    Smm Panel in {area}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="bg-black/60 backdrop-blur-md rounded-full px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4 border border-white/5">
          <p className="text-xs text-gray-400">© 2019–2025 Panel. All Rights Reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="#" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      {/* JOIN BUTTON */}
      <button className="fixed bottom-10 left-0 z-50 bg-sky-500 text-white font-bold py-2 px-4 rounded-r-lg flex items-center gap-2 hover:bg-sky-600 transition-colors shadow-lg">
        <Send className="w-4 h-4 rotate-[-45deg]" />
        Join
      </button>
    </footer>
  )
}
