import { featureCards } from "./featuresData";

type Props = {
  title: string;
  description: string;
  image: string;
   index: number;
  
};

const FeatureCard = ({ title, description, image,index }: Props) => {
  return (
    <article  style={{
    zIndex: featureCards.length - index,
  }} className=" feature-card overflow-hidden rounded-[34px] border-2 border-gray-300 bg-white">
      <div className="grid items-start lg:grid-cols-[380px_1fr]">

        {/* Left Content */}
        <div className="p-8 lg:p-6">
          <h3 className="max-w-[320px] text-[24px] font-medium leading-[1.1] tracking-[-0.03em] text-[#292929]">
            {title}
          </h3>

          <p className="mt-5 max-w-[320px] font-serif text-[20px] italic leading-[1.6] text-[#6F6F6F]">
            {description}
          </p>
        </div>

        {/* Right Image */}
        <div className="flex items-start justify-center p-6 lg:p-8">
          <img
            src={image}
            alt={title}
            
           className="w-[92%] rounded-[18px] border border-[#ECECEC] shadow-[-35px_0_60px_rgba(90,90,90,0.28)]"
          />
        </div>

      </div>
    </article>
  );
};

export default FeatureCard;