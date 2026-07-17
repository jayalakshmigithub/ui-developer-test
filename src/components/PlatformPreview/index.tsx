import { useRef } from "react";
import FeatureCard from "./FeatureCard";
import { featureCards } from "./featuresData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const PlatformPreview = () => {
  const cardsRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
  const ctx = gsap.context(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".feature-card");

    cards.forEach((card, index) => {
      if (index === 0) return;

      gsap.fromTo(
  card,
  {
    y: 120,
  },
  {
    y: -(index * 120),
    ease: "none",
    scrollTrigger: {
      trigger: card,
      start: "top 75%",
      end: "top 55%",
      scrub: 0.8,
    },
  }
);
    });
  }, cardsRef);

  return () => ctx.revert();
}, []);
  return (
    <section id="platform" className="mx-auto max-w-[1440px] px-6 pt-0 pb-0 lg:pt-20 lg:pb-0">

      <div className="grid items-end gap-10 lg:grid-cols-2">

        <div>
          <p className="text-[17px] font-medium text-[#E9AA00] mt-4">
            • Platform Preview
          </p>

          <h2 className="lg:mt-4 mt-2 max-w-[690px] text-[52px] lg:text-[70px] font-light leading-[0.95] tracking-[-0.05em] text-[#292929]">
            Verify documents from a single dashboard.
          </h2>
        </div>

        <p className="max-w-[450px] justify-self-end font-serif text-[18px] lg:text-[20px] leading-9 text-[#626262]">
          One dashboard to request, track, and receive verified credentials,
          from anywhere in the world.
        </p>

      </div>

      <div  ref={cardsRef} className="lg:mt-20 lg:mb-0 mt-8  -mb-56">
        {featureCards.map((card,index ) => (
          <FeatureCard
            key={card.title}
            index={index}
            {...card}
             
          />
        ))}
      </div>

    </section>
  );
};

export default PlatformPreview;