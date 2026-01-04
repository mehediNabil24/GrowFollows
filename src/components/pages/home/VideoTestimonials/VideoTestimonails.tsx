"use client";

import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const videos = [
  { videoid: "hm09-qvt_zA", name: "Camila Torres", link: "https://www.youtube.com/embed/hm09-qvt_zA", img: "https://storage.perfectcdn.com/770smr/ui55f6srd0h36j6r.jpg" },
  { videoid: "06yKMEzjHqk", name: "Wicki", link: "https://www.youtube.com/embed/06yKMEzjHqk", img: "https://storage.perfectcdn.com/770smr/czx462kyazt3ihcs.jpg" },
  { videoid: "PinfRLuDeJ8", name: "Nguyễn", link: "https://www.youtube.com/embed/PinfRLuDeJ8", img: "https://storage.perfectcdn.com/770smr/l58ujuboy453m86b.jpg" },
  { videoid: "RxDQt3ZlT-U", name: "Laura", link: "https://www.youtube.com/embed/RxDQt3ZlT-U", img: "https://storage.perfectcdn.com/770smr/yndksbsk9o6r6yg5.jpg" },
  { videoid: "i4voPxIGIfI", name: "Stella", link: "https://www.youtube.com/embed/i4voPxIGIfI", img: "https://storage.perfectcdn.com/770smr/e68sjzhadz42dnf1.jpg" },
  { videoid: "_2-X75E7VlU", name: "Juan Camilo", link: "https://www.youtube.com/embed/_2-X75E7VlU", img: "https://storage.perfectcdn.com/770smr/rg30b0d45wa5owm4.jpg" },
  { videoid: "4OznX5iyPdo", name: "Arthit", link: "https://www.youtube.com/embed/4OznX5iyPdo", img: "https://storage.perfectcdn.com/770smr/bgbkbx8l5j3dr1aa.jpg" },
  { videoid: "qs-JnLM8vLw", name: "Matt", link: "https://www.youtube.com/embed/qs-JnLM8vLw", img: "https://storage.perfectcdn.com/770smr/s726k8sngf572grh.jpg" },
  { videoid: "4uCu3DXjY5g", name: "Anush", link: "https://www.youtube.com/embed/4uCu3DXjY5g", img: "https://storage.perfectcdn.com/770smr/x9om7cm7ob3cu2lb.jpg" },
];

const VideoTestimonials = () => {
  const [openVideo, setOpenVideo] = useState(null);

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    
    arrows:false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-10 flex flex-col bg-black text-white">
      <div className="container  px-4">
    
<div className="overflow-hidden">
        <Slider {...settings}>
          {videos.map((video) => (
            <div
              key={video.videoid}
              className="px-2 cursor-pointer group"
              onClick={() => setOpenVideo(video.link)}
            >
              <div className="relative flex flex-col overflow-hidden rounded-2xl">
     <img
  src={video.img || "/placeholder.svg"}
  alt={video.name}
  className="w-full h-auto max-h-[400px] sm:max-h-[300px] md:max-h-[350px] lg:max-h-[400px] object-cover transition-transform group-hover:scale-105"
/>


                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-purple-600/80 flex items-center justify-center backdrop-blur-sm group-hover:bg-purple-500/90 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-8 h-8 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 22v-20l18 10-18 10z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-center font-semibold text-purple-400 text-lg">{video.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </Slider>
        </div>

        {/* Modal */}
        {openVideo && (
          <div className="fixed inset-0 z-50 flex  items-center justify-center bg-black/70">
            <div className="bg-black rounded-xl w-[90%] max-w-3xl relative">
              <button
                className="absolute top-3 right-3 text-white text-2xl font-bold"
                onClick={() => setOpenVideo(null)}
              >
                &times;
              </button>
              <div className="aspect-video">
                <iframe
                  src={openVideo}
                  title="Video Player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-xl"
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoTestimonials;
