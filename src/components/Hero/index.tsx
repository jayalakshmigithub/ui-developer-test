import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionValueEvent } from "framer-motion";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.28], [0, -28]);
  const phoneY = useTransform(scrollYProgress, [0, 0.35], [30, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3], [0.08, 1]);
  const leftCardOpacity = useTransform(scrollYProgress, [0.1, 0.36], [0, 1]);
  const leftCardY = useTransform(scrollYProgress, [0.1, 0.36], [38, 0]);
  const rightCardOpacity = useTransform(scrollYProgress, [0.16, 0.42], [0, 1]);
  const rightCardY = useTransform(scrollYProgress, [0.16, 0.42], [38, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    console.log(v);
  });

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#f9f9f9]
    pt-12
    xs:pt-14
    sm:pt-16
    md:pt-20
    lg:pt-14
    xl:pt-16"
    >
      <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-5 text-center sm:px-8">
        {/* Heading */}
        <motion.h1
          id="hero-heading"
          style={{ opacity: textOpacity, y: textY }}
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
          xl:text-[92px]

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
          style={{ opacity: textOpacity, y: textY }}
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
          style={{ opacity: textOpacity, y: textY }}
          className="
          py-3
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
        <img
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

          h-[300px]
          xs:h-[340px]
          sm:mt-8
          sm:h-[430px]
          md:h-[520px]
          lg:mt-[58px]
          lg:h-[620px]
          xl:h-[660px]

          lg:-translate-y-8
        "
        >
          {/* Phone */}
          <img
            src="/assets/images/iPhone 14 Pro.png"
            alt="Mobile certificate application preview"
            className="
            absolute
            left-1/2
            top-0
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

          {/* Left Card */}
          <img
            src="/assets/images/img2.png"
            alt="250+ trusted organizations"
            className="
            absolute
            z-20
            h-auto
            rounded-[15px]

            w-[120px]
            xs:w-[135px]
            sm:w-[180px]
            md:w-[250px]
            lg:w-[360px]

            left-[-10px]
            xs:left-[-20px]
            sm:left-[-12px]
            md:left-[2%]
            lg:left-[2%]

            top-[90px]
            xs:top-[100px]
            sm:top-[100px]
            md:top-[110px]
            lg:top-[50px]
          "
          />

          {/* Right Card */}
          <img
            src="/assets/images/img1.png"
            alt="credentials verified securely"
            className="
            absolute
            z-20
            h-auto
            rounded-[15px]

            w-[120px]
            xs:w-[135px]
            sm:w-[180px]
            md:w-[250px]
            lg:w-[360px]

            right-[-10px]
            xs:right-[-20px]
            sm:right-[-12px]
            md:right-[2%]
            lg:right-[1%]

            top-[160px]
            xs:top-[100px]
            sm:top-[100px]
            md:top-[150px]
            lg:top-[200px]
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
