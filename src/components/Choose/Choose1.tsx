import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "../Common/SectionTitle";

export interface ChooseProps {
  subtitle: string;
  title: string;
  content: string;
  FeatureList: string[];
  FeatureList2: string[];
  btnname: string;
  btnurl: string;
}

const Choose1 = (props: ChooseProps) => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center flex-col-reverse">
          {/* Content (Left) */}
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <SectionTitle SubTitle={props.subtitle} Title={props.title} />
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                {props.content}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <ul className="space-y-4">
                {props.FeatureList?.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-3 text-lg font-medium text-gray-800"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                      <Image
                        src="/assets/images/icon/checkmarkIcon.svg"
                        alt="check"
                        width={16}
                        height={16}
                      />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-4">
                {props.FeatureList2?.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-3 text-lg font-medium text-gray-800"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                      <Image
                        src="/assets/images/icon/checkmarkIcon.svg"
                        alt="check"
                        width={16}
                        height={16}
                      />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={props.btnurl}
              className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-md font-semibold hover:bg-gray-800 transition shadow-md"
            >
              <span>{props.btnname}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z" />
              </svg>
            </Link>
          </div>

          {/* Thumbnails (Right) */}
          <div className="order-1 lg:order-2 relative w-full h-[600px] flex justify-center items-center">
            {/* Background Shape */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 opacity-60 max-w-full">
              <Image
                src="/assets/images/shape/advanceThumbShape1_1.png"
                alt="shape"
                width={546}
                height={546}
                className="w-full h-auto"
              />
            </div>
            {/* Main Phone Image 1 */}
            <div className="absolute left-0 bottom-10 z-10 hover:-translate-y-4 transition-transform duration-500 hidden sm:block">
              <Image
                src="/assets/images/advantage/advantageThumb1_1.png"
                alt="Phone 1"
                width={366}
                height={591}
                className="w-72 h-auto drop-shadow-2xl"
              />
            </div>
            {/* Main Phone Image 2 */}
            <div className="absolute right-0 top-10 z-20 hover:-translate-y-4 transition-transform duration-500">
              <Image
                src="/assets/images/advantage/advantageThumb1_2.png"
                alt="Phone 2"
                width={369}
                height={589}
                className="w-80 sm:w-72 h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choose1;
