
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
  const phoneY = useTransform(scrollYProgress, [0, 0.35], [34, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3], [0.08, 1]);
  const leftCardOpacity = useTransform(scrollYProgress, [0.1, 0.36], [0, 1]);
  const leftCardY = useTransform(scrollYProgress, [0.1, 0.36], [38, 0]);
  const rightCardOpacity = useTransform(scrollYProgress, [0.16, 0.42], [0, 1]);
  const rightCardY = useTransform(scrollYProgress, [0.16, 0.42], [38, 0]);


useMotionValueEvent(scrollYProgress, "change", (v)=>{
  console.log(v);
});
  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#f9f9f9] pt-16 sm:pt-20 lg:pt-[60px] "
    >
      <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-5 text-center sm:px-8">
        <motion.h1
          id="hero-heading"
          className="max-w-[980px] text-[42px] font-semibold leading-[0.90] tracking-[-0.065em] text-[#292929] sm:text-[64px] lg:text-[92px] xl:text-[96px]"
          style={{ opacity: textOpacity, y: textY }}
        >
          Verification That
          <span className="block bg-gradient-to-r from-[#e7af00] via-[#ffe791] to-[#e7ad00] bg-clip-text text-transparent">
            Starts At The Source.
          </span>
        </motion.h1>

        <motion.p
          className="mt-7 max-w-[610px] font-serif text-[15px] leading-[1.5] text-[#666] sm:mt-8 sm:text-[18px] lg:text-[19px]"
          style={{ opacity: textOpacity, y: textY }}
        >
          Lorem ipsum lorem ipsum Lorem ipsum lorem ipsum lorem
          <br className="hidden sm:block" /> lorem ipsum Lorem ipsum lorem ipsum
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
          style={{ opacity: textOpacity, y: textY }}
        >
          <a
            href="#book-demo"
            className="inline-flex h-[49px] items-center gap-3 rounded-full bg-gradient-to-br from-[#f8bf3b] to-[#ee9300] py-1 pl-5 pr-1.5 text-[16px] font-medium text-white shadow-[0_8px_20px_rgba(226,146,0,0.2)]"
          >
            Book a Demo
            <span aria-hidden="true" className="grid size-[36px] place-items-center rounded-full bg-[#f9aa18] text-[18px] leading-none">
              ▷
            </span>
          </a>
          <a
            href="#how-it-works"
            className="inline-flex h-[49px] items-center rounded-full bg-white px-6 text-[16px] font-medium text-[#ed9400] shadow-[0_8px_22px_rgba(50,50,50,0.04)]"
          >
            See how it works <span aria-hidden="true" className="ml-2 text-[20px] leading-none">↗</span>
          </a>
        </motion.div>

        <div className="relative lg:-translate-y-8 h-[490px]  w-full sm:mt-8 sm:h-[590px] lg:mt-[58px] lg:h-[580px]">
  <img
  src="/assets/images/hero_gradient.png"
  alt=""
  aria-hidden="true"
className="pointer-events-none absolute left-1/2 top-[-1100px] z-0 h-auto w-[1100px] -translate-x-1/2 lg:left-[50%] lg:translate-x-0"
  // style={{ opacity: glowOpacity }}
/>

          <motion.img
            src="/assets/images/iPhone 14 Pro.png"
            alt="Mobile certificate application preview"
            className="absolute left-1/2 top-0 z-10 h-auto w-[280px] -translate-x-1/2 drop-shadow-[0_18px_22px_rgba(0,0,0,0.12)] sm:w-[372px] lg:w-[486px]"
            style={{ y: phoneY }}
          />

          <motion.img
            src="/assets/images/card1.png"
            alt="250+ trusted organizations"
            className="absolute left-[-42px] top-[106px] z-20 h-auto w-[212px] rounded-[15px] shadow-[0_12px_28px_rgba(60,60,60,0.08)] sm:left-[2%] sm:top-[132px] sm:w-[278px] lg:left-[9%] lg:top-[44px] lg:w-[310px] "
            style={{ opacity: leftCardOpacity, y: leftCardY }}
          />

          <motion.img
            src="/assets/images/card2.png"
            alt="10,000+ credentials verified securely"
            className="absolute right-[-45px] top-[298px] z-20 h-auto w-[212px] rounded-[15px] shadow-[0_12px_28px_rgba(60,60,60,0.08)] sm:right-[2%] sm:top-[372px] sm:w-[278px] lg:right-[6%] lg:top-[211px] lg:w-[310px] "
            style={{ opacity: rightCardOpacity, y: rightCardY }}
          />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[106px] overflow-hidden sm:h-[136px] lg:h-[155px]">
        <div className="absolute left-1/2 top-[28px] h-[200px] w-[130%] -translate-x-1/2 rounded-t-[50%] border-t-[2px] border-[#f2e5c6] bg-[#fbf4e5] sm:top-[38px]" />
        <div className="absolute left-1/2 top-[39px] h-[200px] w-[126%] -translate-x-1/2 rounded-t-[50%] border-t-2 border-dashed border-white bg-white sm:top-[51px]" />
      </div>
    </section>
  );
};

export default Hero;