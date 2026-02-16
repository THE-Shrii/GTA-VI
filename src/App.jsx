import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState } from "react";
import "remixicon/fonts/remixicon.css";

const App = () => {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });

    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".character", {
      scale: 1.4,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.from(".line", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      stagger: 0.2,
      ease: "expo.out",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.7,
      });
    });
  }, [showContent]);

  return (
    <>
      <div className="flex items-center justify-center svg fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-black">
       <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: "100%", height: "120vh" }}
        >
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontSize="120"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            mask="url(#viMask)"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className="landing w-full h-screen bg-black">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-10">
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-15 h-2 bg-white"></div>
                  <div className="line w-12 h-2 bg-white"></div>
                  <div className="line w-9 h-2 bg-white"></div>
                </div>
                <h3 className="text-4xl -mt-[11px] leading-none  text-white font-bold">
                  ROCKSTAR
                </h3>
              </div>
            </div>

            <div className="imagesdiv relative w-full h-screen overflow-hidden">
              <img
                src="./sky.png"
                alt=""
                className="sky scale-[1.1] absolute top-0 left-0 w-full h-full object-cover"
              />
              <img
                src="./bg.png"
                alt=""
                className="scale-[1.1] bg absolute top-0 left-0 w-full h-full object-cover"
              />

              <div
                className="text absolute top-20 left-200 text-white -translate-x-1/2 
              flex flex-col gap-3"
              >
                <h1 className="text-[7rem] leading-none -ml-40"> grand </h1>
                <h1 className="text-[7rem] leading-none ml-20"> theft </h1>
                <h1 className="text-[7rem] leading-none -ml-50"> Auto </h1>
              </div>
              <img
                src="./girlbg.png"
                alt=""
                className="charcter absolute -bottom-[37%] left-1/2 -translate-x-1/2 scale-[0.56]"
              />
            </div>

            <div className="btmbar text-white sticky bottom-0 left-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-4xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          <div className="w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-16 py-16">
            <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-[1400px] text-white gap-12">
              {/* Left Image */}
              <div className="w-full md:w-1/2 flex items-center justify-center">
                <img
                  src="./imag.png"
                  alt=""
                  className="w-[80%] md:w-full max-w-[600px] object-contain"
                />
              </div>

              {/* Right Content */}
              <div className="w-full md:w-1/2">
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  Still Running,
                </h1>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  Not Hunting
                </h1>

                <p className="mt-6 text-base md:text-lg text-gray-300">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Distinctio possimus asperiores nam omnis inventore nesciunt.
                </p>

                <p className="mt-4 text-base md:text-lg text-gray-300">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Eligendi nesciunt quia similique velit excepturi soluta.
                </p>

                <button className="mt-10 bg-yellow-500 hover:bg-yellow-400 transition px-8 py-4 text-black text-lg md:text-xl font-semibold">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
