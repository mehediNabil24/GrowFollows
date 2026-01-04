'use client';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function Advantage() {

  const slides = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M24.1657 9.48263L23.878 10.1426C23.6675 10.6257 22.9992 10.6257 22.7887 10.1426L22.5011 9.48263C21.9883 8.30589 21.0648 7.36898 19.9124 6.85643L19.026 6.46226C18.5469 6.24912 18.5469 5.55178 19.026 5.33864L19.8628 4.9665C21.0448 4.44077 21.9849 3.46919 22.4888 2.25247L22.7842 1.53929C22.9901 1.04224 23.6766 1.04224 23.8824 1.53929L24.1778 2.25247C24.6818 3.46919 25.6219 4.44077 26.804 4.9665L27.6406 5.33864C28.1199 5.55178 28.1199 6.24912 27.6406 6.46226L26.7544 6.85643C25.602 7.36898 24.6784 8.30589 24.1657 9.48263ZM2.33337 4.66651C2.33337 4.02218 2.85571 3.49984 3.50004 3.49984H16.3334V5.83317H4.66671V22.1665H23.3334V12.8332H25.6667V23.3332C25.6667 23.9775 25.1444 24.4998 24.5 24.4998H3.50004C2.85571 24.4998 2.33337 23.9775 2.33337 23.3332V4.66651ZM8.16671 15.1665H10.5V19.8332H8.16671V15.1665ZM12.8334 8.16651H15.1667V19.8332H12.8334V8.16651ZM17.5 11.6665H19.8334V19.8332H17.5V11.6665Z" fill="white"/>
        </svg>
      ),
      title: "Fast Online Growth",
      text: "Grow your business online quickly with our SMM panel. With that, you get more followers, likes, and views to help your brand become popular online."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34" fill="none">
          <path d="M17 31.1668C9.176 31.1668 2.83337 24.8241 2.83337 17.0002C2.83337 9.17613 9.176 2.8335 17 2.8335C24.824 2.8335 31.1667 9.17613 31.1667 17.0002C31.1667 24.8241 24.824 31.1668 17 31.1668ZM17 28.3335C23.2593 28.3335 28.3334 23.2594 28.3334 17.0002C28.3334 10.7409 23.2593 5.66683 17 5.66683C10.7408 5.66683 5.66671 10.7409 5.66671 17.0002C5.66671 23.2594 10.7408 28.3335 17 28.3335ZM18.4167 17.0002H24.0834V19.8335H15.5834V9.91683H18.4167V17.0002Z" fill="white"/>
        </svg>
      ),
      title: "Save Valuable Time",
      text: "No need to do everything manually as we take care of it and save your time for real. Plus, the SMM services help you manage social media tasks automatically."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M5.83333 3.5V22.1667H24.5V24.5H3.5V3.5H5.83333ZM23.675 7.3417L25.3249 8.99163L18.6667 15.6499L15.1667 12.1508L10.1583 17.1583L8.50837 15.5084L15.1667 8.85009L18.6667 12.3492L23.675 7.3417Z" fill="white"/>
        </svg>
      ),
      title: "Increase Online Presence",
      text: "Make your brand more visible online with an individual presence. In other words, your name will be well-known in social media with our service."
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section id="advantage" className=" advantage  bg-[rgb(11,11,20)] py-[100px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="title text-4xl font-bold text-white">
            Advantages of Using Our<br/> SMM Panel Services
          </h2>
          <p className="txt text-gray-300 mt-4">
            Our SMM service provider comes with vast benefits that you don’t want to miss out on for your businesses.
          </p>
        </div>

        <div className="advantage-slider-wrap relative">
          <span className="advantage-slider-shadow advantage-slider-shadow-left absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-black/50 to-transparent"></span>
          <span className="advantage-slider-line advantage-slider-line-left absolute left-0 top-0 h-full w-1 bg-white/20"></span>

          <Slider {...settings} className="advantage-slider">
            {slides.map((slide, index) => (
              <div key={index} className="px-3">
                <div className="advantage-slide bg-[#1C0620] rounded-xl p-6 flex flex-col items-center text-center h-full">
                  <div className="advantage-slide-icon mb-4">
                    {slide.icon}
                  </div>
                  <h3 className="advantage-slide-title text-xl font-semibold text-white mb-2">
                    {slide.title}
                  </h3>
                  <p className="txt advantage-slide-txt text-gray-300">
                    {slide.text}
                  </p>
                </div>
              </div>
            ))}
          </Slider>

          <span className="advantage-slider-shadow advantage-slider-shadow-right absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-black/50 to-transparent"></span>
          <span className="advantage-slider-line advantage-slider-line-right absolute right-0 top-0 h-full w-1 bg-white/20"></span>
        </div>
      </div>
    </section>
  );
}
