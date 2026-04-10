import React from 'react';
import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';

const HowWork = () => {
    return (
        <section className="py-24 bg-gray-50 bg-[url('/assets/images/shape/introShape1_2.png')] bg-cover bg-no-repeat bg-center">
            <div className="container mx-auto px-4 z-10 relative">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <SectionTitle
                        SubTitle="How It Work"
                        Title="Make Your Device Manage Everything For You!"
                    />
                </div>
                
                <div className="relative mt-20">
                    {/* Desktop Connector Line Shape */}
                    <div className="absolute top-10 left-0 w-full hidden xl:block opacity-50 -z-10">
                        <Image src="/assets/images/shape/workProcessShape1_1.png" alt="line" width={1416} height={225} className="w-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative z-10 hover:-translate-y-2 duration-300">
                            <div className="text-primary font-bold tracking-widest uppercase mb-4 text-sm bg-blue-50 px-4 py-2 rounded-full inline-block">STEP - 01</div>
                            <div className="text-2xl font-bold mb-4 text-gray-900">Download App</div>
                            <div className="text-gray-600 leading-relaxed">There are many variations of passages of Lorem</div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative z-10 xl:mt-12 hover:-translate-y-2 duration-300">
                            <div className="text-primary font-bold tracking-widest uppercase mb-4 text-sm bg-blue-50 px-4 py-2 rounded-full inline-block">STEP - 02</div>
                            <div className="text-2xl font-bold mb-4 text-gray-900">Create account</div>
                            <div className="text-gray-600 leading-relaxed">There are many variations of passages of Lorem</div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative z-10 hover:-translate-y-2 duration-300">
                            <div className="text-primary font-bold tracking-widest uppercase mb-4 text-sm bg-blue-50 px-4 py-2 rounded-full inline-block">STEP - 03</div>
                            <div className="text-2xl font-bold mb-4 text-gray-900">Install App, & Enjoy</div>
                            <div className="text-gray-600 leading-relaxed">There are many variations of passages of Lorem</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWork;
