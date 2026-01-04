'use client';
import Image from "next/image"

import { ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@nextui-org/react"

export default function HeroCTA() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex flex-col">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.23robo.info/projects/growfollows/img/register-bg.webp"
          alt="Cosmic Background"
          fill
          className="object-cover "
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 flex-grow flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Text and CTA */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Register today <br />
                <span className="text-white/90">with Growfollows</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                Want to take charge of your online growth? Then, join Growfollows to get the best cheap SMM panel and
                watch your brand soar. It&apos;s time to sign in now!
              </p>
            </div>

            <Button className="group relative h-14 px-8 rounded-full bg-gradient-to-r from-[#d946ef] to-[#7c3aed] text-white border-none shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2 font-bold text-lg">
                Sign in
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
            </Button>
          </div>

          {/* Right Side: Hero Image (Wizard illustration) */}
          <div className="relative flex justify-center items-center animate-in fade-in zoom-in duration-1000 delay-200">
            <div className="relative w-full max-w-[600px] aspect-square">
              {/* This represents the wizard illustration with floating elements */}
              <Image
                src="/register-right-img.webp"
                alt="Wizard using laptop with social media stats"
                fill
                className="object-contain drop-shadow-[0_0_30px_rgba(124,58,237,0.3)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Features Section */}
      <div className="relative z-10 w-full py-16 px-4 bg-gradient-to-t from-black to-transparent">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#1a1a1a]/80 border border-white/10 text-primary shadow-[0_0_15px_rgba(217,70,239,0.2)]">
            <Sparkles className="w-4 h-4 fill-primary" />
            <span className="text-sm font-bold uppercase tracking-wider">Best Services on your budget</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Cheap SMM Panel for all your needs
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              No matter what platform you select, you can always have the best services on your budget. You can easily
              access the Paytm SMM | Mpesa | MTN panel that is relatively cheaper than other competitors.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
