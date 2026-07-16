import FeatureCard from "./FeatureCard";
import { featureCards } from "./featuresData";

const PlatformPreview = () => {
  return (
    <section className="mx-auto max-w-[1440px] px-6  lg:py-20">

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

      <div className="mt-24 space-y-12">
        {featureCards.map((card) => (
          <FeatureCard
            key={card.title}
            {...card}
          />
        ))}
      </div>

    </section>
  );
};

export default PlatformPreview;