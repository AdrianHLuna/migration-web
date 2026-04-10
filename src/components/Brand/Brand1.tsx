"use client";
import React from 'react';
import Image from 'next/image';
import data from '@/Data/brand1.json';

const Brand1 = () => {
    // Duplicate the data to create a seamless infinite scrolling effect
    const duplicatedData = [...data, ...data];

    return (
        <div className="py-20 border-y border-gray-100 bg-white overflow-hidden relative">
            <div className="container mx-auto px-4 z-10 relative">
                <h2 className="text-center text-xl text-gray-500 font-semibold mb-12 uppercase tracking-widest">
                    Millions of clients trust us
                </h2>
            </div>
            
            {/* Infinite Marquee Native implementation */}
            <div className="flex w-[200%] animate-marquee">
                {duplicatedData.map((item, index) => (
                    <div key={index} className="w-1/2 md:w-1/4 lg:w-1/6 flex-shrink-0 flex items-center justify-center px-4">
                        <div className="group opacity-50 hover:opacity-100 transition-opacity duration-300">
                            <Image 
                                src={item.img} 
                                alt="Brand Logo" 
                                width={200}
                                height={60}
                                className="grayscale group-hover:grayscale-0 transition duration-300 object-contain h-12 w-auto"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Brand1;
