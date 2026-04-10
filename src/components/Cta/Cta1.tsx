import React from "react";
import Image from "next/image";
import Link from "next/link";

interface CtaProps {
    subtitle: string;
    title: string;
    content: string;
    btnurl1: string;
    btnurl2: string;
    img: string;
}

const Cta1 = ({ subtitle, title, content, btnurl1, btnurl2, img }: CtaProps) => {
    return (
        <section className="py-24 relative overflow-hidden bg-primary bg-gradient-to-r from-blue-600 to-indigo-600">
            {/* Background absolute shapes */}
            <div className="absolute top-10 left-10 opacity-30 hidden xl:block animate-[pulse_4s_infinite]">
                <Image src="/assets/images/shape/ctaShape1_1.png" alt="shape" width={373} height={147} />
            </div>
            <div className="absolute bottom-10 right-20 opacity-30 hidden xl:block">
                <Image src="/assets/images/shape/ctaShape1_2.png" alt="shape" width={228} height={143} />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20 hidden md:block w-full">
                <Image src="/assets/images/shape/ctaShape1_3.png" alt="shape" width={606} height={272} className="w-full max-w-4xl mx-auto" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col-reverse xl:flex-row items-center gap-16">
                    {/* Content Left */}
                    <div className="w-full xl:w-2/3">
                        <div className="mb-10">
                            <div className="inline-flex items-center space-x-2 text-white bg-white/20 px-4 py-2 rounded-full font-semibold mb-6 shadow-sm">
                                <span>{subtitle}</span>
                                <Image src="/assets/images/icon/fireIcon.svg" alt="fire" width={16} height={17} />
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                                {title}
                            </h2>
                            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
                                {content}
                            </p>
                        </div>

                        {/* Store Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <Link href={btnurl1} className="hover:scale-105 transition-transform duration-300 shadow-xl rounded-lg overflow-hidden">
                                <Image src="/assets/images/cta/ctaplayStore1_1.png" alt="Play Store" width={190} height={55} className="h-[55px] w-auto" />
                            </Link>
                            <Link href={btnurl2} className="hover:scale-105 transition-transform duration-300 shadow-xl rounded-lg overflow-hidden">
                                <Image src="/assets/images/cta/ctaAppleStore1_1.png" alt="Apple Store" width={190} height={55} className="h-[55px] w-auto" />
                            </Link>
                        </div>
                    </div>

                    {/* Image Right */}
                    <div className="w-full xl:w-1/3 flex justify-center xl:justify-end perspective-1000">
                        <div className="relative hover:-translate-y-4 transition-transform duration-500 hover:rotate-2">
                            <Image src={img} alt="App Preview" width={643} height={322} className="w-full max-w-lg drop-shadow-2xl rounded-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cta1;
