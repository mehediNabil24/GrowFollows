"use client"

import Image from "next/image"

export default function StatisticsSection() {
  return (
    <section id="statistics" className="py-20 bg-black relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, #1e1b4b 1px, transparent 1px), linear-gradient(to bottom, #1e1b4b 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Left: Growfollows Social Stats */}
          <div className="lg:col-span-7 bg-[#0f0715] border border-white/5 rounded-[2rem] p-8 flex flex-col justify-between group hover:border-purple-500/30 transition-all duration-500">
            <div className="mb-8">
              {/* Social Icons Grid - Replicating the visual from the image */}
              <div className="mb-4">
                <img
                  className="img-responsive statistics-social-box-img"
                  src="https://i.23robo.info/projects/growfollows/img/statistics-social-img.webp"
                  alt="Growfollows"
                  title="Growfollows"
                />              
                </div>

              <h2 className="text-3xl font-bold text-white mt-10 mb-4">Statistics Of Growfollows</h2>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                Growfollows has clients from all over the world! We're also proud to have over 50 million active users
                and more than 5,000 active services. And, people stick with us as we offer top-quality plans at the
                lowest prices. Plus, our team works non-stop to make sure you get outcomes that last long.
              </p>
            </div>
          </div>

          {/* Top Right: Success Rate Gauge */}
         <div className="lg:col-span-5 bg-[#0f0715] border border-white/5 rounded-[2rem] p-8 flex flex-col items-center justify-center group hover:border-purple-500/30 transition-all duration-500">
  <div className="relative w-full aspect-square max-w-[280px] mb-6 flex items-center justify-center">
    <div className="statistics-social-box statistics-social-box1 relative">
      
      {/* 98% ABOVE IMAGE */}
      <span className="success-rate-img-txt absolute bottom-3 left-1/2 -translate-x-1/2 text-2xl font-bold text-purple-400">
        98%
      </span>

      <div className="success-rate-img-wrap">
        <img
          className="img-responsive success-rate-img"
          src="https://i.23robo.info/projects/growfollows/img/success-rate-img.webp"
          alt="Growfollows"
          title="Growfollows"
        />
      </div>

    </div>
  </div>

  <h2 className="text-2xl font-bold text-white mb-1">Success Rate</h2>
  <p className="text-gray-500 text-sm">Satisfying Customer</p>
</div>


          {/* Bottom Left: Payment Orbit */}
          <div className="lg:col-span-6 bg-[#0f0715] border border-white/5 rounded-[2rem] p-0 overflow-hidden flex flex-col group hover:border-purple-500/30 transition-all duration-500 h-[400px]">
            <div className="flex-grow relative flex items-center justify-center">
              {/* Radial background lines */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[80%] h-[80%] border border-purple-500/10 rounded-full" />
                <div className="w-[60%] h-[60%] border border-purple-500/10 rounded-full" />
                <div className="w-[40%] h-[40%] border border-purple-500/10 rounded-full" />
              </div>

              <Image
                src="https://i.23robo.info/projects/growfollows/img/statistics-payment-img.webp"
                alt="Payment Methods"
                width={400}
                height={300}
                className="relative z-10 object-contain max-h-[80%]"
              />
            </div>
            <div className="p-8 pt-0">
              <h2 className="text-2xl font-bold text-white">Multiple Payment Method</h2>
            </div>
          </div>

          {/* Bottom Right: Order Statistics */}
          <div className="lg:col-span-6 bg-[#0f0715] border border-white/5 rounded-[2rem] p-8 flex flex-col group hover:border-purple-500/30 transition-all duration-500 h-[400px]">
            <div className="flex-grow flex items-center justify-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                {[
                  { value: "10645666", label: "Orders Completed" },
                  { value: "$0.001", sub: "per 1K", label: "Price Starting From" },
                  { value: "2822", label: "Services Available" },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-purple-500/30 flex flex-col items-center justify-center text-center p-2 mb-4 bg-gradient-to-b from-purple-500/5 to-transparent shadow-[inset_0_0_20px_rgba(168,85,247,0.1)]">
                      <span className="text-white font-bold text-sm md:text-lg leading-tight">{stat.value}</span>
                      {stat.sub && <span className="text-purple-400 text-[10px] font-medium">{stat.sub}</span>}
                    </div>
                    <span className="text-gray-400 text-[10px] md:text-xs text-center uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <h2 className="text-2xl font-bold text-white">Statistics</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
