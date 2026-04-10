import React from 'react';
import Image from 'next/image';

interface FeatureCardProps {
    img: string;
    title: string;
    content: string;
}

const FeatureCard = ({ img, title, content }: FeatureCardProps) => {
    return (
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-xl transition-shadow duration-300 group mb-6">
            <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center bg-blue-50 text-primary rounded-2xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                {/* Because images are SVGs but we want to hover effect, we keep Next/Image but we can't easily change SVG color securely without direct SVG injection. That is fine. */}
                <Image src={img} alt="icon" width={40} height={40} className="transition-transform group-hover:brightness-0 group-hover:invert" />
            </div>
            <div>
                <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{title}</h4>
                <p className="text-gray-600 leading-relaxed">{content}</p>
            </div>
        </div>
    );
};

export default FeatureCard;
