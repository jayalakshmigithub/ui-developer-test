import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const OrbitSection = () => {
const contentRef = useRef<HTMLDivElement>(null);
const [isHovered, setIsHovered] = useState(false);
const orbitRef = useRef<HTMLDivElement>(null);
const sectionRef = useRef<HTMLDivElement>(null);

  // const workflowCards = [
  //   {
  //     title: (
  //       <>
  //         Compliance &amp;
  //         <br />
  //         Mobility Teams
  //       </>
  //     ),
  //     icon: "/assets/icons/icon1.svg",
  //     className: "left-[12%] top-[22%]",
  //   },
  //   {
  //     title: (
  //       <>
  //         Immigration
  //         <br />
  //         Law Firms
  //       </>
  //     ),
  //     icon: "/assets/icons/icon2.svg",
  //     className: "right-[13%] top-[12%]",
  //   },
  //   {
  //     title: (
  //       <>
  //         Financial
  //         <br />
  //         Institutions
  //       </>
  //     ),
  //     icon: "/assets/icons/icon3.svg",
  //     className: "right-[10%] top-[48%]",
  //   },
  //   {
  //     title: (
  //       <>
  //         HR &amp; Recruitment
  //         <br />
  //         Firms
  //       </>
  //     ),
  //     icon: "/assets/icons/icon4.svg",
  //     className: "left-[10%] bottom-[16%]",
  //   },
  //   {
  //     title: (
  //       <>
  //         Universities &amp; Training
  //         <br />
  //         Institutes
  //       </>
  //     ),
  //     icon: "/assets/icons/icon1.svg",
  //     className: "right-[14%] bottom-[10%]",
  //   },
  // ];
  
 const workflowCards = [
  {
    title: "Compliance & Mobility Teams",
    icon: "/assets/icons/icon1.svg",
    className: `
      left-0 top-4
      sm:left-2 sm:top-6
      md:left-[8%] md:top-[20%]
      lg:left-[12%] lg:top-[22%]
    `,
  },
  {
    title: "Immigration Law Firms",
    icon: "/assets/icons/icon2.svg",
    className: `
      right-0 top-4
      sm:right-2 sm:top-6
      md:right-[8%] md:top-[12%]
      lg:right-[13%] lg:top-[12%]
    `,
  },
  {
    title: "Financial Institutions",
    icon: "/assets/icons/icon3.svg",
    className: `
      right-0 top-1/2
      sm:right-2
      md:right-[6%] md:top-[48%]
      lg:right-[10%] lg:top-[48%]
    `,
  },
  {
    title: "HR & Recruitment Firms",
    icon: "/assets/icons/icon4.svg",
    className: `
      left-0 bottom-4
      sm:left-2 sm:bottom-6
      md:left-[6%] md:bottom-[16%]
      lg:left-[10%] lg:bottom-[16%]
    `,
  },
  {
    title: "Universities & Training Institutes",
    icon: "/assets/icons/icon1.svg",
    className: `
      right-0 bottom-4
      sm:right-2 sm:bottom-6
      md:right-[8%] md:bottom-[10%]
      lg:right-[14%] lg:bottom-[10%]
    `,
  },
];


useLayoutEffect(() => {
  if (!orbitRef.current) return;

  const cards = gsap.utils.toArray<HTMLElement>(".orbit-card");

  const state = {
    angle: 0,
    radius: 290,
  };

  const updateCards = () => {
    cards.forEach((card, index) => {
      const yOffsets = [-25, 15, -15, 20, -10];
     const startAngles = [
    0,
    68,
    150,
    225,
    305,
];

const a =
    (state.angle + startAngles[index]) *
    Math.PI /
    180;

      // gsap.set(card, {
      //   x: Math.cos(a) * state.radius,
      //   y: Math.sin(a) * state.radius,
      //   xPercent: -50,
      //   yPercent: -50,
      // });
      const xRadius = state.radius;
const yRadius = state.radius * 0.75;

gsap.set(card, {
  x: Math.cos(a) * xRadius,
 y: Math.sin(a) * yRadius + yOffsets[index], 
  xPercent: -50,
  yPercent: -50,
});
    });
  };

  // Initial position
  updateCards();

  const ctx = gsap.context(() => {
   gsap.to(state, {
  angle: 90,
  radius: 240,
  duration: 2,
  ease: "none",

 scrollTrigger: {
  trigger: sectionRef.current,
  start: "top 80%",
  end: "+=1800",
  scrub: 3,
},

  onUpdate: updateCards,
});
  }, orbitRef);

  return () => {
    ctx.revert();
  };
}, []);

const heading =
  "PDFs get forged. Emails get lost. Manual checks create liability.";
const paragraph =
  "Lorem replaces static documents with cryptographically signed credentials issued directly from the source, with a full audit trail.";
 const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const wordVariants = {
  hidden: {
    color: "#9CA3AF",
  },
  visible: {
    color: "#292929",
    transition: {
      duration: 0.25,
    },
  },
};
  return (
    <section
       aria-labelledby="workflows-heading"
  className="
    relative
    z-20
    overflow-hidden

     -mt-[calc(56px+55vh)]
   xs:-mt-[calc(64px+55vh)]
   sm:-mt-[calc(80px+65vh)]
   md:-mt-[calc(96px+75vh)]
  lg:-mt-[calc(380px+85vh)]

    pb-24
    sm:pb-32
    lg:pb-44

    lg:bg-[linear-gradient(to_bottom,transparent_0,transparent_220px,#f9f9f9_220px)]
  "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-30 -left-30 size-[500px] rounded-full bg-[#ffcf50]/60 blur-[120px]"
      />

      {/* <article className="relative mx-auto min-h-[590px] max-w-[1740px] overflow-hidden sm:min-h-[720px] lg:h-[760px] lg:min-h-0 scale-[0.85] translate-x-2 sm:scale-[0.95] lg:scale-[1] min-[1740px]:ml-[calc((100%-1740px)/2)] min-[1740px]:w-[calc(100%-(100%-1740px)/2)] min-[1740px]:max-w-none">
        <img
          src="/assets/images/FolderTop.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0  z-0 size-full -translate-x-2 scale-[1.022] object-fill opacity-90"
        />
        <img
          src="/assets/images/FolderTop.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 right-8 z-10 size-full -translate-x-2 object-fill mt-6 "
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[220px] z-20
             bg-gradient-to-b
             from-transparent
             via-[#f9f9f9]/40
             to-[#f9f9f9]"
        />
        <div className="relative z-20 mx-auto flex max-w-[1450px] flex-col justify-center px-[38px] py-[100px] sm:px-[74px] sm:py-[154px] lg:min-h-[430px] lg:px-[122px] lg:py-[180px]">
          <h2 className="max-w-[1420px] text-[38px] font-light  leading-[1.04] tracking-[-0.06em] text-[#292929] sm:text-[57px] lg:text-[66px] xl:text-[72px] mt-10">
            PDFs get forged. Emails get lost. Manual checks create liability.
          </h2>
          <p className="mt-7 max-w-[1410px] text-[28px] font-light leading-[1.1] tracking-[-0.055em] text-gray-400 sm:text-[45px] lg:mt-10 lg:text-[54px] xl:text-[60px]">
            Lorem replaces static documents with cryptographically signed
            credentials issued directly from the source, with a full audit
            trail.
          </p>
        </div>
      </article> */}
      <article
  className="
     group
    relative
    mx-auto
    overflow-hidden

    min-h-[340px]
    sm:min-h-[470px]
    md:min-h-[600px]
    lg:h-[760px]
    lg:min-h-0

    w-full
    max-w-[1740px]

    scale-100
    lg:scale-100

    min-[1740px]:ml-[calc((100%-1740px)/2)]
    min-[1740px]:w-[calc(100%-(100%-1740px)/2)]
    min-[1740px]:max-w-none
  "
>
  {/* Folder Background */}
  <img
    src="/assets/images/FolderTop.png"
    alt=""
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      inset-0
      z-0
      size-full
      object-fill

      opacity-90

      scale-[1.01]
      md:scale-[1.015]
      lg:scale-[1.02]
    "
  />

  {/* Folder Highlight */}
  <img
    src="/assets/images/FolderTop.png"
    alt=""
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      inset-0
      z-10
      size-full
      object-fill

      mt-2
      sm:mt-3
      lg:mt-6

      opacity-95
    "
  />

  {/* Bottom Fade */}
  <div
    aria-hidden="true"
    className="
      absolute
      bottom-0
      inset-x-0
      z-20

      h-[100px]
      sm:h-[150px]
      md:h-[180px]
      lg:h-[220px]

      bg-gradient-to-b
      from-transparent
      via-[#f9f9f9]/40
      to-[#f9f9f9]
    "
  />

  {/* Content */}
  <div
   ref={contentRef}
     onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
    className="
   
    group
      relative
      z-20
      mx-auto
      flex
      max-w-[1450px]
      flex-col
      justify-center

      px-6
      py-16

      sm:px-10
      sm:py-24

      md:px-14
      md:py-28

      lg:px-[122px]
      lg:py-[180px]
    "
  >

    <motion.h2
  variants={containerVariants}
  initial="hidden"
  animate={isHovered ? "visible" : "hidden"}
  className="
    mt-2

    max-w-[1420px]

    font-light
    tracking-[-0.06em]
    leading-[1.05]

    text-[24px]
    sm:text-[36px]
    md:text-[48px]
    lg:text-[66px]
    xl:text-[72px]

    group
  "
>
  {heading.split(" ").map((word, index) => (
    <motion.span
      key={index}
      variants={wordVariants}
      className="inline-block"
    >
      {word}&nbsp;
    </motion.span>
  ))}
</motion.h2>
   {/* <h2
  className="
    mt-2

    max-w-[1420px]

    font-light
    tracking-[-0.06em]
    leading-[1.05]

    text-[24px]
    sm:text-[36px]
    md:text-[48px]
    lg:text-[66px]
    xl:text-[72px]

    group
  "
>
  {heading.split(" ").map((word, index) => (
  <motion.span
  key={index}
   className="inline-block"
  initial={{ color: "#9CA3AF" }}
  animate={{
    color: isInView ? "#292929" : "#9CA3AF",
  }}
  transition={{
    duration: 0.35,
    delay: index * 0.03,
  }}
>
  {word}&nbsp;
</motion.span>

  ))}
</h2> */}

<motion.p
  variants={containerVariants}
  initial="hidden"
  animate={isHovered ? "visible" : "hidden"}
  className="
    mt-5
    max-w-[1400px]

    font-light
    tracking-[-0.045em]
    leading-[1.15]

    text-[18px]
    sm:text-[26px]
    md:text-[34px]
    lg:mt-10
    lg:text-[54px]
    xl:text-[60px]

    group
  "
>
  {paragraph.split(" ").map((word, index) => (
    <motion.span
      key={index}
      variants={wordVariants}
      className="inline-block"
    >
      {word}&nbsp;
    </motion.span>
  ))}
</motion.p>
    {/* <p
  className="
    mt-5
    max-w-[1400px]

    font-light
    tracking-[-0.045em]
    leading-[1.15]

    text-[18px]
    sm:text-[26px]
    md:text-[34px]
    lg:mt-10
    lg:text-[54px]
    xl:text-[60px]

    group
  "
>
  {paragraph.split(" ").map((word, index) => (
  <motion.span
  key={index}
   className="inline-block"
  initial={{ color: "#9CA3AF" }}
  animate={{
    color: isInView ? "#292929" : "#9CA3AF",
  }}
  transition={{
    duration: 0.50,
    delay: index * 0.06,
  }}
>
  {word}&nbsp;
</motion.span>
  ))}
</p> */}
  </div>
</article>

      <div className="relative mx-auto   max-w-[1280px] px-5 text-center -mt-3 sm:px-8 lg:mt-8">
        <p className="text-[18px] font-medium text-[#e9aa00] mb-2">
          • Who It&apos;s For
        </p>
        <h2
          id="workflows-heading"
          className="mx-auto  lg:mt-3 max-w-[900px] text-[40px] font-medium leading-[0.96] tracking-[-0.06em] text-[#292929] sm:text-[60px] lg:text-[72px]"
        >
          Built for workflows where
          <span className="block">trust is non-negotiable.</span>
        </h2>
        <p className="mt-6 font-serif text-[18px] text-[#626262] sm:text-[20px]">
          Wherever credentials matter, Lorem handles the verification
        </p>

      <div
  className="
    relative
    mx-auto
    mt-10

    h-[360px]
    xs:h-[420px]
    sm:h-[500px]
    md:h-[580px]
    lg:h-[650px]

    max-w-[1080px]
  "
>
  {/* Outer Ring */}
  <div
    aria-hidden="true"
    className="
      absolute
      left-1/2
      top-1/2
      size-[260px]
      xs:size-[320px]
      sm:size-[420px]
      md:size-[520px]
      lg:size-[610px]

      -translate-x-1/2
      -translate-y-1/2

      rounded-[39%]
      border-4
      sm:border-[6px]
      lg:border-[8px]
      border-white/75
    "
  />

  {/* Middle Ring */}
  <div
    aria-hidden="true"
    className="
      absolute
      left-1/2
      top-1/2
      size-[210px]
      xs:size-[260px]
      sm:size-[340px]
      md:size-[420px]
      lg:size-[500px]

      -translate-x-1/2
      -translate-y-1/2

      rounded-[35%]
      border-4
      sm:border-[6px]
      lg:border-[7px]
      border-white/85
    "
  />

  {/* Inner Circle */}
  <div
    aria-hidden="true"
    className="
      absolute
      left-1/2
      top-1/2
      size-[170px]
      xs:size-[210px]
      sm:size-[280px]
      md:size-[340px]
      lg:size-[396px]

      -translate-x-1/2
      -translate-y-1/2

      rounded-[31%]
      border-4
      sm:border-[6px]
      lg:border-[7px]
      border-white/90

      bg-[radial-gradient(circle_at_65%_38%,#fffadf_0%,#ffe7a7_42%,#f4d78f_100%)]
      shadow-[0_0_65px_rgba(255,207,79,0.42)]
    "
  />

  {/* Center Logo */}
  <div
    className="
      absolute
      left-1/2
      top-1/2
      grid

      size-[58px]
      xs:size-[72px]
      sm:size-[90px]
      md:size-[105px]
      lg:size-[122px]

      -translate-x-1/2
      -translate-y-1/2

      place-items-center

      rounded-[18px]
      sm:rounded-[24px]
      lg:rounded-[30px]

      border-2
      sm:border-[3px]
      lg:border-4

      border-white
      bg-white
      shadow-[0_10px_28px_rgba(201,151,36,0.12)]
    "
  >
    <img
      src="/assets/images/logo.png"
      alt="Lorem"
      className="
        h-8
        xs:h-10
        sm:h-12
        lg:h-[55px]
        w-auto
      "
    />
  </div>

  {/* Workflow Cards */}
<div className="mt-10 flex flex-col gap-4 lg:hidden">
  {workflowCards.map((card) => (
    <div
      key={card.title}
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-white/70
        bg-white/80
        px-5
        py-4
        shadow-[0_10px_30px_rgba(0,0,0,0.04)]
        backdrop-blur-sm
      "
    >
      <img
        src={card.icon}
        alt=""
        className="h-10 w-10 flex-shrink-0"
      />

      <span className="text-[16px] font-medium text-[#555]">
        {card.title}
      </span>
    </div>
  ))}
</div>


<div  ref={sectionRef} className="relative mx-auto mt-10 hidden lg:block h-[650px] max-w-[1080px]">

 
  <div
    aria-hidden="true"
    className="absolute left-1/2 top-1/2 size-[610px] -translate-x-1/2 -translate-y-1/2 rounded-[39%] border-[8px] border-white/75"
  />

  
  <div
    aria-hidden="true"
    className="absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[35%] border-[7px] border-white/85"
  />

 
  <div
    aria-hidden="true"
    className="absolute left-1/2 top-1/2 size-[396px] -translate-x-1/2 -translate-y-1/2 rounded-[31%] border-[7px] border-white/90 bg-[radial-gradient(circle_at_65%_38%,#fffadf_0%,#ffe7a7_42%,#f4d78f_100%)] shadow-[0_0_65px_rgba(255,207,79,0.42)]"
  />

  
  <div className="absolute left-1/2 top-1/2 grid size-[122px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[30px] border-4 border-white bg-white shadow-[0_10px_28px_rgba(201,151,36,0.12)]">
    <img
      src="/assets/images/logo.png"
      alt="Lorem"
      className="h-[55px] w-auto"
    />
  </div>

  <div
      ref={orbitRef}
      className="absolute inset-0 pointer-events-none"
  >
    {workflowCards.map(card=>(
      <div
        key={card.title}
        className="orbit-card absolute left-1/2 top-1/2 pointer-events-auto
        flex items-center gap-3 rounded-full border border-white/70
        bg-white/80 px-6 py-4
        shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-sm"
      >
        <img src={card.icon} className="h-8 w-8 flex-shrink-0"/>
        <span className="text-[18px] text-[#777]">{card.title}</span>
      </div>
    ))}
  </div>
</div>
</div>
      </div>
    </section>
  );
};

export default OrbitSection;
