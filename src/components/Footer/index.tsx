import { footerLinks } from "./footerData";
import { useEffect, useRef, useState } from "react";

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

useEffect(() => {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  setPrefersReducedMotion(mediaQuery.matches);

  const handleChange = (e: MediaQueryListEvent) => {
    setPrefersReducedMotion(e.matches);
  };

  mediaQuery.addEventListener("change", handleChange);

  return () => {
    mediaQuery.removeEventListener("change", handleChange);
  };
}, []);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoadVideo(true);
        observer.disconnect();
      }
    },
    {
      rootMargin: "300px",
    }
  );

  if (footerRef.current) {
    observer.observe(footerRef.current);
  }

  return () => observer.disconnect();
}, []);
useEffect(() => {
  if (videoRef.current) {
    videoRef.current.playbackRate = 1.3;
  }
}, [shouldLoadVideo]);
  return (
    <footer ref={footerRef} id="contact" className="mx-auto mt-4 max-w-[1600px] px-6 pb-8 lg:px-12 lg:-mt-50">
      <div className="relative overflow-hidden rounded-[36px] bg-black px-10 py-14 text-white lg:px-16 lg:py-16">
     {/* {
  shouldLoadVideo && !prefersReducedMotion && (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
     className="
  absolute
  inset-0
  h-full
  w-full
  object-cover
  scale-125
  opacity-35
  saturate-150
  contrast-125
"
    >
      <source
        src="/assets/videos/footer_video.mp4"
        type="video/mp4"
      />
    </video>
  )
} */}
{prefersReducedMotion ? (
  <img
    src="/assets/images/footerStatic.png"
    alt="footer static image reduced motion"
    aria-hidden="true"
    className="
      absolute
      inset-0
      h-full
      w-full
      object-cover
      scale-125
      opacity-35
    "
  />
) : (
  shouldLoadVideo && (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="
        absolute
        inset-0
        h-full
        w-full
        object-cover
        scale-125
        opacity-35
        saturate-150
        contrast-125
      "
    >
      <source
        src="/assets/videos/footer_video.mp4"
        type="video/mp4"
      />
    </video>
  )
)}
    {/* DARK OVERLAY */}
    <div
      className="
        absolute
        inset-0
        bg-black/40
      "
    />

       
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-[320px] w-[320px] rounded-full bg-[#F4A62A]/40 blur-[160px]" />
        <div className="pointer-events-none absolute -bottom-32 right-[-60px] h-[320px] w-[320px] rounded-full bg-[#0B4D8F]/20 blur-[160px]" />

        <div className="
    relative
    grid
    grid-cols-1
    gap-10

    sm:grid-cols-2
    sm:gap-x-12
    sm:gap-y-10

    lg:grid-cols-4
    lg:gap-12
  ">

          {/* Product */}
          <div>
            <h3 className="mb-6 text-[24px] font-medium">
              Product
            </h3>

            <ul className="space-y-3">
              {footerLinks.product.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[17px] text-white/70 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 text-[24px] font-medium">
              Company & Resources
            </h3>

            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[17px] text-white/70 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-[24px] font-medium">
              Contact
            </h3>

            <div className="space-y-4 text-[17px] text-white/70">
              <p className="flex items-center gap-3">
                <img
                  src="/assets/icons/location.png"
                  alt="Location"
                  className="h-5 w-5"
                />
                USA
              </p>

              <p className="flex items-center gap-3">
                <img
                  src="/assets/icons/call.png"
                  alt="Phone"
                  className="h-5 w-5"
                />
                +971 51 547 3625
              </p>
            </div>
          </div>

          {/* Connect */}
          <div className="flex flex-col items-start lg:items-start ">
            <h3 className="mb-6 text-[24px] font-medium">
              Connect
            </h3>

            <div className="flex gap-3">
              {["linkedin", "instagram", "mail"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white"
                >
                  <img
                    src={`/assets/icons/${icon}.png`}
                    alt={icon}
                    className="h-5 w-5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

      

        <div className="relative mt-16 border-t border-white/10 pt-8 text-center text-[15px] text-white/45 lg:text-right">
          © 2026 Lorem.app. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

