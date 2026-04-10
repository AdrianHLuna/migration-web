import React from 'react';
import Image from 'next/image';

interface SectionTitleProps {
    Title: string;
    SubTitle: string;
}

const SectionTitle = ({ Title, SubTitle }: SectionTitleProps) => {
    return (
        <div className="mb-12">
            <div className="flex items-center justify-center lg:justify-start space-x-2 text-lg font-semibold mb-4 text-primary">
                <span dangerouslySetInnerHTML={{ __html: SubTitle }} />
                <Image src="/assets/images/icon/fireIcon.svg" alt="fire" width={16} height={17} />
            </div>
            <h2 
                className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight"
                dangerouslySetInnerHTML={{ __html: Title }} 
            />
        </div>
    );
};

export default SectionTitle;
