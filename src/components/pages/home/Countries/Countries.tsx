"use client"

import { useRef } from "react"
import Image from "next/image"
import Slider from "react-slick"
import { ChevronLeft, ChevronRight, MousePointer2, Youtube } from "lucide-react"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

const countriesData = [
  {
    img: "https://storage.perfectcdn.com/770smr/8ejmx4rmzn76ey5f.png",
    title: "SMM Panel Service in Nigeria",
    desc: "Looking for a reliable SMM panel in Nigeria? Growfollows gives top-notch marketing solutions to help businesses and influencers to grow. From content creation to engagement in posts, our affordable plans ensure success. Get tailored solutions for the Nigerian market and start reaching your goals from us!",
    link: "https://growfollows.com/smm-panel-in-nigeria",
  },
  {
    img: "https://storage.perfectcdn.com/770smr/q7m82qe43apr9m1a.png",
    title: "SMM Panel Service in Indonesia",
    desc: "Find the most affordable SMM panel in Indonesia from Growfollows. With instant delivery and high-quality services, we are here to help you grow your post's reach. Plus, our team works hard to give a 24/7 support team for the best results. Now, ensure your online visibility with our trusted services today.",
    link: "https://growfollows.com/smm-panel-in-indonesia",
  },
  {
    img: "https://storage.perfectcdn.com/770smr/nyik0ip5a6553j13.png",
    title: "SMM Panel Service in Egypt",
    desc: "Make best use of your social media impact in Egypt with Growfollows! In fact, our SMM panel gives real reach, followers, and strategic content promotion to help your brand. With bulk order, cheap pricing, and 24/7 support, we ensure your brand stands out in Egypt’s competitive space!",
    link: "https://growfollows.com/smm-panel-in-egypt",
  },
  {
    img: "https://storage.perfectcdn.com/770smr/7jmtump3w6r275b5.png",
    title: "SMM Panel Service in Brazil",
    desc: "Get targeted reach in Brazil with our top-rated SMM panel. Achieve your digital marketing goals with our panel!",
    link: "https://growfollows.com/smm-panel-in-brazil",
  },
  {
    img: "https://storage.perfectcdn.com/770smr/mx5jcclwnaw86ikw.png",
    title: "SMM Panel Service in India",
    desc: "At Growfollows, we offer a custom-made Indian SMM panel plan to get online reach. Pick the right plan from us today!",
    link: "https://growfollows.com/smm-panel-in-india",
  },
]

export default function Countries() {
  const sliderRef = useRef<Slider>(null)

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <div className="  bg-[rgb(11,11,20)] ">
    <section id="countries" className=" py-24  bg-[rgb(11,11,20)] ">
      {/* Background with Cosmic Starry Image and Grid */}
      <div className="absolute inset-0 z-0 opacity-40">
     
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Top 9 Countries Using Our SMM Panel</h2>
          <p className="text-gray-400 max-w-4xl mx-auto text-sm leading-relaxed">
            There are many countries that use Shakergainske SMM Panel, including India, the United States, Kenya,
            Uganda, Tanzania, Turkey, Brazil, Iran, Nigeria, Rwanda, Germany, Indonesia, Italy, Thai, German, Brazil,
            France, and more Targeted Social Media Marketing Services available at Shakergainske. With our fast
            services, we can serve you anywhere in the world. Explore our website so you can learn more about it.
          </p>
        </div>

        {/* Visual Showcase: Mobile Mockup + Flanking Stats */}
        <div className="relative flex flex-col items-center justify-center mb-24">
          <div className="relative w-full max-w-4xl flex items-center justify-center">
            {/* Left Card: Child Panel Offer */}
            <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-56 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl z-20">
                 <div className="country-img-wrap mb-12 relative w-full h-[300px] md:h-[400px]">
          <Image
            src="https://storage.perfectcdn.com/770smr/uwciso8r6au3wql3.webp"
            alt="Countries using SMM Panel"
            fill
            className="country-img object-cover rounded-lg"
          />
        </div>
            </div>

            {/* Central Mobile Mockup */}
            <div className="relative w-[300px] h-[600px] z-10">
              <div className="absolute inset-0 bg-[#0a0a0a] rounded-[3rem] border-8 border-[#1a1a1a] overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                {/* Mockup App Content */}
                <div className="p-6 space-y-6 bg-gradient-to-b from-[#1a0b2e] to-black h-full overflow-y-auto custom-scrollbar">
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xs font-bold text-white">12:00</span>
                    <div className="flex gap-1 items-center">
                      <div className="w-3 h-2 bg-white/40 rounded-sm" />
                      <div className="w-4 h-3 bg-white rounded-sm" />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Image
                      src="https://storage.perfectcdn.com/770smr/5u7ej7xfw7gozesh.png"
                      alt="Growfollows"
                      width={100}
                      height={30}
                      className="h-6 w-auto"
                    />
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Countries</p>
                    <div className="flex flex-wrap gap-2">
                      {/* Simplified country flags for mockup */}
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 overflow-hidden relative"
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-50`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Service List</p>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-[10px] text-gray-500">
                      Search
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Our Pricing</p>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/5"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-purple-500/20" />
                          <div className="w-16 h-2 bg-white/20 rounded" />
                        </div>
                        <span className="text-[10px] font-bold text-white">$0.00</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: YouTube Growth */}
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-56 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl z-20">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xl font-bold text-white">Youtube</h4>
                    <p className="text-xs text-gray-500">30.00% Growth</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                    <Youtube className="w-5 h-5 text-white" />
                  </div>
                </div>
                {/* Visual Bar Chart */}
                <div className="flex items-end gap-3 h-24">
                  {[40, 60, 30, 80, 50].map((h, i) => (
                    <div key={i} className="flex-grow bg-purple-600 rounded-t-md" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Countries Slider */}
        <div className="mb-12">
          <Slider ref={sliderRef} {...settings}>
            {countriesData.map((country, index) => (
              <div key={index} className="px-3 outline-none">
                <div className="h-full bg-[#0a0a0a]/80 backdrop-blur-md border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6 group hover:border-purple-500/30 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full overflow-hidden relative border-2 border-white/10 shadow-xl">
                    <Image src={country.img || "/placeholder.svg"} alt={country.title} fill className="object-cover" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors leading-snug">
                      {country.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-4">{country.desc}</p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={country.link}
                      className="group/btn relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#d946ef] to-[#7c3aed] text-white font-bold text-sm shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all duration-300"
                    >
                      <span>Explore more</span>
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Slider Controls */}
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r from-[#d946ef] to-[#7c3aed] text-white shadow-lg hover:scale-110 transition-transform active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r from-[#d946ef] to-[#7c3aed] text-white shadow-lg hover:scale-110 transition-transform active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
    </div>
  )
}
