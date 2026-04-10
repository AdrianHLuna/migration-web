import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface AboutProps {
    img1: string;
    img2: string;
    subtitle: string;
    title: string;
    content: string;
    FeatureList: string[];
    btnname: string;
    btnurl: string;
}

const About1 = (props: AboutProps) => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    {/* Left: Images */}
                    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                        {/* Decorative Background blob */}
                        <div className="absolute inset-0 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10 transform translate-x-10 -translate-y-10 scale-110"></div>
                        
                        {/* Decorative Shapes */}
                        <div className="absolute -top-10 -left-10 hidden md:block animate-[bounce_4s_infinite]">
                            <Image src="/assets/images/shape/aboutThumbShape1_1.png" alt="shape" width={67} height={67} />
                        </div>
                        <div className="absolute top-1/2 -right-4 hidden md:block animate-[pulse_3s_infinite]">
                            <Image src="/assets/images/shape/aboutThumbShape1_4.png" alt="shape" width={28} height={28} />
                        </div>
                        
                        {/* Main Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 z-10 w-4/5">
                            <Image src={props.img1} alt="About Us" width={436} height={530} className="w-full h-auto object-cover" />
                        </div>
                        
                        {/* Floating Image */}
                        <div className="absolute bottom-10 right-0 z-20 w-1/2 animate-[bounce_6s_infinite] shadow-lg rounded-xl overflow-hidden border-4 border-white bg-white">
                            <Image src={props.img2} alt="About Info" width={216} height={108} className="w-full h-auto" />
                        </div>
                    </div>
                    
                    {/* Right: Content */}
                    <div>
                        <div className="mb-8">
                            <div className="flex items-center space-x-2 text-lg font-semibold mb-4 text-primary">
                                <span>{props.subtitle}</span>
                                <Image src="/assets/images/icon/fireIcon.svg" alt="fire" width={16} height={17} />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
                                {props.title}
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {props.content}
                            </p>
                        </div>
                        
                        <ul className="mb-10 space-y-4">
                            {props.FeatureList?.map((item, index) => (
                                <li key={index} className="flex items-center space-x-4 text-lg font-medium text-gray-800">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                                        <Image src="/assets/images/icon/checkmarkIcon.svg" alt="check" width={16} height={16} />
                                    </div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <Link 
                            href={props.btnurl}
                            className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-4 rounded-md font-semibold hover:bg-opacity-90 transition shadow-md shadow-primary/20"
                        >
                            <span>{props.btnname}</span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About1;
