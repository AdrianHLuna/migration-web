import React from 'react';
import Header1 from '@/components/Header/Header1';
import HeroBanner1 from '@/components/HeroBanner/HeroBanner1';
import Brand1 from '@/components/Brand/Brand1';
import About1 from '@/components/About/About1';
import HowWork from '@/components/HowWork/HowWork';
import Choose1 from '@/components/Choose/Choose1';
import Feature1 from '@/components/Feature/Feature1';
import Pricing1 from '@/components/Pricing/Pricing1';
import Cta1 from '@/components/Cta/Cta1';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <div className="relative font-sans text-gray-800 bg-white min-h-screen">
      <Header1 />
      <HeroBanner1
        subtitle="<span className='text-primary pr-2'>News!</span>Find Your Solution"
        title="We Develop Websites, Applications, and Brands."
        content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable."
        btnname="Get Started Now"
        btnurl="/contact"
        btntwo="Learn More"
        btn2url="/about"
        cusimg="/assets/images/intro/introProfileThumb1_1.png"
        cusnumber="2,291"
        cuscontent="Happy Customers"
        rating="4.8/5"
        ratingcon="Rating"
        img="/assets/images/intro/introThumb1_1.png"
      />
      <Brand1 />
      <About1
        img1="/assets/images/about/aboutThumb1_1.png"
        img2="/assets/images/about/aboutThumb1_2.png"
        subtitle="About Our App"
        title="Simple Reports & Analytics Backdown As it"
        content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour."
        FeatureList={[
            "With our Technological and Marketing Solutions.",
            "We are trusted all over the world.",
            "Start Your 14 Days Free Trials Today!",
        ]}                
        btnname="Discover More"
        btnurl="/about"
      />
      <HowWork /> 
      <Choose1
        subtitle="App Advantage"
        title="Get Benefit By Using Trending Apps"
        content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly"
        FeatureList={[
            "Friendly Design",
            "SEO Optimized",
        ]} 
        FeatureList2={[
            "Cloud Storage",
            "Strong Security",
        ]}                 
        btnname="Download App"
        btnurl="/about"
      />
      <Feature1 />
      <Pricing1 />
      <Cta1
        subtitle="Our App"
        title="Download our app and start your free trail to get started today!"
        content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised"
        btnurl1="https://play.google.com/store"
        btnurl2="https://www.apple.com/store"
        img="/assets/images/cta/ctaThumb1_1.png"
      />
      <Footer />
    </div>
  );
}
