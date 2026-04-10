import React from "react";
import Image from "next/image";
import FeatureCard from "../Card/FeatureCard";
import SectionTitle from "../Common/SectionTitle";

const Feature1 = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionTitle
            SubTitle="Why using our app"
            Title="Our app is great for individuals, startups and enterprises"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Cards */}
          <div className="flex flex-col">
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_1.svg"
              title="High usability"
              content="There are many variations of passages of Lorem Ipsum"
            />
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_2.svg"
              title="Action Reminder"
              content="There are many variations of passages of Lorem Ipsum"
            />
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_3.svg"
              title="Merge Files"
              content="There are many variations of passages of Lorem Ipsum"
            />
          </div>

          {/* Center Image */}
          <div className="relative flex justify-center py-10 lg:py-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-70 animate-[pulse_5s_infinite]">
              <Image
                src="/assets/images/shape/wcuThumbShape1_1.png"
                alt="shape"
                width={376}
                height={377}
                className="max-w-[400px]"
              />
            </div>
            <div className="relative z-10 animate-[bounce_4s_infinite]">
              <Image
                src="/assets/images/wcu/wcuThumb1_1.png"
                alt="Main Feature"
                width={376}
                height={342}
                className="w-full max-w-sm drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right Cards */}
          <div className="flex flex-col">
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_4.svg"
              title="Free Live Chat"
              content="There are many variations of passages of Lorem Ipsum"
            />
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_5.svg"
              title="Social Share"
              content="There are many variations of passages of Lorem Ipsum"
            />
            <FeatureCard
              img="/assets/images/icon/wcuIcon1_6.svg"
              title="Custom Shortcuts"
              content="There are many variations of passages of Lorem Ipsum"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature1;
