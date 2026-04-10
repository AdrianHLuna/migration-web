"use client"
import React, { useState } from "react";
import Image from "next/image";
import PricingCard from "../Card/PricingCard";

const Pricing1 = () => {
    const [isActive, setIsActive] = useState('monthly');

    const commonFeatures = [
        "7 days free access",
        "Maximum of 5 collaborators",
        "Cloud backup 1GB",
        "Maximum 50 tasks per week",
        "Updates for 1 Year",
    ];

    return (
        <section className="py-24 bg-gray-50 bg-[url('/assets/images/shape/introShape1_1.png')] bg-cover bg-center">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="flex items-center justify-center space-x-2 text-lg font-semibold mb-4 text-primary">
                        <span>Our Pricing</span>
                        <Image src="/assets/images/icon/fireIcon.svg" alt="img" width={16} height={17} />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Choose The Plans That Suits You!</h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        There are many variations of passages of Lorem Ipsum available, but the majority have
                    </p>
                </div>

                <div className="flex justify-center mb-16">
                    <div className="bg-white p-2 rounded-full shadow-sm border border-gray-100 inline-flex">
                        <button 
                            className={`px-8 py-3 rounded-full font-bold transition-colors ${isActive === 'monthly' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
                            onClick={() => setIsActive('monthly')}
                        >
                            Monthly
                        </button>
                        <button 
                            className={`px-8 py-3 rounded-full font-bold transition-colors ${isActive === 'yearly' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
                            onClick={() => setIsActive('yearly')}
                        >
                            Yearly
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Simplified for React conditional rendering */}
                    <PricingCard
                        name="Basic Plan"
                        price={isActive === 'monthly' ? "$14.99" : "$34.99"}
                        monthly={isActive === 'monthly' ? "Per Month" : "Per Year"}
                        content="There are many variations of passages of Lorem Ipsum available, but the majority"
                        FeatureList={commonFeatures} 
                        btnname="Get You Free plan"
                        btnurl="/pricing"
                    />

                    <PricingCard
                        name="Standard Plan"
                        price={isActive === 'monthly' ? "$19.99" : "$64.99"}
                        monthly={isActive === 'monthly' ? "Per Month" : "Per Year"}
                        content="There are many variations of passages of Lorem Ipsum available, but the majority"
                        FeatureList={commonFeatures} 
                        btnname="Get You Free plan"
                        btnurl="/pricing"
                    />

                    <PricingCard
                        name="Premium Plan"
                        price={isActive === 'monthly' ? "$24.99" : "$84.99"}
                        monthly={isActive === 'monthly' ? "Per Month" : "Per Year"}
                        content="There are many variations of passages of Lorem Ipsum available, but the majority"
                        FeatureList={commonFeatures} 
                        btnname="Get You Free plan"
                        btnurl="/pricing"
                    />
                </div>
            </div>
        </section>
    );
};

export default Pricing1;
