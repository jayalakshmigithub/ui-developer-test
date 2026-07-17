import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionValueEvent } from "framer-motion";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
const textOpacity = useTransform(
  scrollYProgress,
  [0, 0.01, 0.04],
  [1, 0.2, 0]
);

const textY = useTransform(
  scrollYProgress,
  [0, 0.04],
  [0, -220]
);
const textScale = useTransform(
  scrollYProgress,
  [0, 0.05],
  [1, 0.9]
);
const buttonY = useTransform(
  scrollYProgress,
  [0, 0.04],
  [0, -218]
);
const buttonOpacity = useTransform(
  scrollYProgress,
  [0, 0.008, 0.03],
  [1, 0.2, 0]
);
  

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    console.log(v);
  });



const phoneAnimation = {
  hidden: {
    opacity: 0,
    y: 120,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};
const phoneY = useTransform(
    scrollYProgress,
    [0,0.2],
    [220,0]
);
useMotionValueEvent(phoneY, "change", (v) => {
  console.log("phoneY", v);
});
const phoneScale = useTransform(
    scrollYProgress,
    [0,0.22],
    [0.78,1]
);

const leftOpacity = useTransform(
  scrollYProgress,
  [0.015, 0.08],
  [0, 1]
);

const leftY = useTransform(
  scrollYProgress,
  [0.015, 0.08],
  [120, 0]
);

const rightOpacity = useTransform(
  scrollYProgress,
  [0, 0.08],
  [0.3, 1]
);

const rightY = useTransform(
  scrollYProgress,
  [0.04, 0.11],
  [80, 0]
);
const leftX = useTransform(
  scrollYProgress,
  [0.015, 0.08],
  [-80, 0]
);

const rightX = useTransform(
  scrollYProgress,
  [0.04, 0.11],
  [7, 0]
);

const glowOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.45],
    [0, 1]
);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-x-clip bg-[#f9f9f9]
    pt-12
    xs:pt-14
    sm:pt-16
    md:pt-20
    lg:pt-14
    xl:pt-16"
    >
      <div className="relative z-20 mx-auto flex max-w-[1180px] flex-col items-center px-5 text-center sm:px-8">
        {/* Heading */}
        <motion.h1
            id="hero-heading"
  style={{
    opacity: textOpacity,
    y: textY,
    scale: textScale,
  }}
          className="
          max-w-[980px]
          font-semibold
          text-[#292929]
          leading-[0.9]
          tracking-[-0.04em]

          text-[28px]
          xs:text-[32px]
          sm:text-[44px]
          md:text-[58px]
          lg:text-[78px]
          xl:text-[90px]

          sm:tracking-[-0.05em]
          lg:tracking-[-0.065em]
        "
        >
          Verification That
          <span className="block bg-gradient-to-r from-[#e7af00] via-[#ffe791] to-[#e7ad00] bg-clip-text text-transparent">
            Starts At The Source.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
        
 
  
  style={{
    opacity: textOpacity,
    y: textY,
    scale: textScale,
  }}
          className="
          mt-6
          max-w-[300px]
          font-serif
          text-[14px]
          leading-[1.6]
          text-[#666]

          xs:max-w-[340px]

          sm:mt-7
          sm:max-w-[430px]
          sm:text-[15px]

          md:max-w-[520px]
          md:text-[17px]

          lg:mt-8
          lg:max-w-[610px]
          lg:text-[19px]
        "
        >
          Lorem ipsum lorem ipsum Lorem ipsum lorem ipsum lorem
          <br className="hidden sm:block" />
          lorem ipsum Lorem ipsum lorem ipsum
        </motion.p>

        {/* Buttons */}
        <motion.div
          
  
 style={{
    y: buttonY,
    opacity: buttonOpacity,
    scale: textScale,
  }}
          className="
          sm:py-3
          lg:py-0
          mt-7
          flex
          flex-wrap
          items-center
          justify-center
          gap-2

          sm:mt-8
          sm:gap-3

          lg:mt-10
          lg:gap-4
        "
        >
          <a
            href="#book-demo"
            className="
            inline-flex
            h-10
            items-center
            gap-2
            rounded-full
            bg-gradient-to-br
            from-[#f8bf3b]
            to-[#ee9300]
            px-4
            text-[14px]
            font-medium
            text-white
            shadow-[0_8px_20px_rgba(226,146,0,0.2)]

            sm:h-11
            sm:px-5

            lg:h-[49px]
            lg:gap-3
            lg:pl-5
            lg:pr-1.5
            lg:text-[16px]
          "
          >
            Book a Demo
            <span
              aria-hidden="true"
              className="
              grid
              size-7
              place-items-center
              rounded-full
              bg-[#f9aa18]
              text-[14px]

              sm:size-8

              lg:size-9
              lg:text-[18px]
            "
            >
              ▷
            </span>
          </a>

          <a
            href="#how-it-works"
            className="
            inline-flex
            h-10
            items-center
            justify-center
            whitespace-nowrap
            rounded-full
            border
            border-[#ECECEC]
            bg-white
            px-4
            text-[14px]
            font-medium
            text-[#ED9400]
            shadow-[0_8px_20px_rgba(0,0,0,0.05)]

            sm:h-11
            sm:px-8

            lg:h-[49px]
            lg:px-6
            lg:text-[16px]
          "
          >
            See how it works
            <span className="ml-2">↗</span>
          </a>
        </motion.div>

        {/* Gradient */}
        <motion.img
  
          src="/assets/images/hero_gradient.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-85%]  w-[180%]
max-w-[1300px]  z-0 h-auto  -translate-x-1/2 lg:left-[50%] lg:translate-x-0"
          // style={{ opacity: glowOpacity }}
        />

        {/* Phone Area */}
        <div
          className="
          relative
          w-full
z-20

              h-[calc(300px+55vh)]
         xs:h-[calc(340px+55vh)]
         sm:h-[calc(430px+65vh)]
         md:h-[calc(520px+75vh)]
          sm:mt-2
lg:mt-2
          lg:h-[calc(620px+85vh)]
xl:h-[calc(680px+85vh)]

          lg:-translate-y-8
        "
        >
          {/* Phone */}
          <div           className="
           sticky
           top-20
           w-full
           h-[300px]
           xs:h-[340px]
           sm:h-[430px]
           md:h-[520px]            lg:h-[620px]
           xl:h-[680px]
        ">

         
          <motion.img
          style={{
    y: phoneY,
    scale: phoneScale
}}

            src="/assets/images/iPhone 14 Pro.png"
            alt="Mobile certificate application preview"
            className="
            absolute
            left-1/2
            -top-60
            z-10
            h-auto
            -translate-x-1/2
            drop-shadow-[0_18px_22px_rgba(0,0,0,0.12)]

            w-[180px]
            xs:w-[210px]
            sm:w-[290px]
            md:w-[360px]
            lg:w-[470px]
          "
          />
           </div>

          {/* Left Card */}
           {/* <motion.img
  src="/assets/images/img2.png"
  className="absolute left-18 top-30 z-[9999] w-[330px]"
  style={{
    opacity: 1,
    x: 0,
    y: 0,
  }}
/> */}
          <motion.img
     
 style={{
    opacity: 1,
    x: 0,
    y: 0,
  }}

            src="/assets/images/img2.png"
            alt="250+ trusted organizations"
            className="
            absolute
           z-30
            h-auto
            rounded-[15px]
drop-shadow-[0_28px_60px_rgba(0,0,0,0.22)]
            w-[120px]
            xs:w-[135px]
            sm:w-[180px]
            md:w-[250px]
            lg:w-[320px]

            left-[-8px]
            xs:left-[-20px]
            sm:left-[-12px]
            md:left-[2%]
            lg:left-[7%]

            top-[50px]
            xs:top-[20px]
            sm:top-[30px]
            md:top-[110px]
            lg:top-[70px]
          "
          />

          {/* Right Card */}
          <motion.img
        
    
 style={{
  opacity: 1,
  x: rightX,
  y: rightY,
}}
            src="/assets/images/img1.png"
            alt="credentials verified securely"
            className="
            absolute
            z-30
            h-auto
            rounded-[15px]
drop-shadow-[0_28px_60px_rgba(0,0,0,0.22)]
            w-[120px]
            xs:w-[135px]
            sm:w-[180px]
            md:w-[250px]
            lg:w-[360px]

            right-[-4px]
            xs:right-[-10px]
            sm:right-[-12px]
            md:right-[2%]
            lg:right-[5%]

            top-[30px]
            xs:top-[100px]
            sm:top-[100px]
            md:top-[150px]
            lg:top-[50px]
          "
          />
        </div>
      </div>

      {/* Bottom Curve */}
      {/* <div
        aria-hidden="true"
        className="
        pointer-events-none
        absolute
        inset-x-0
        bottom-0
        z-30
        overflow-hidden

        h-[70px]
        sm:h-[100px]
        md:h-[125px]
        lg:h-[155px]
      "
      >
        <div className="absolute left-1/2 top-[28px] h-[200px] w-[130%] -translate-x-1/2 rounded-t-[50%] border-t-[2px] border-[#f2e5c6] bg-[#fbf4e5] sm:top-[38px]" />

        <div className="absolute left-1/2 top-[39px] h-[200px] w-[126%] -translate-x-1/2 rounded-t-[50%] border-t-2 border-dashed border-white bg-white sm:top-[51px]" />
      </div> */}
    </section>
  );
};

export default Hero;
