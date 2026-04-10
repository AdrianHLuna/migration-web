
import Image from 'next/image';
import Link from 'next/link';

export interface HeroProps {
  subtitle: string;
  title: string;
  content: string;
  btnname: string;
  btnurl: string;
  btntwo: string;
  btn2url: string;
  cusimg: string;
  cusnumber: string;
  cuscontent: string;
  rating: string;
  ratingcon: string;
  img: string;
}

const HeroBanner1 = (props: HeroProps) => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gray-50 bg-[url('/assets/images/intro/introShape1_1.png')] bg-cover bg-no-repeat bg-center">
      
      {/* Decorative Floating Shapes */}
      <div className="absolute top-10 left-10 hidden xl:block animate-[bounce_5s_infinite]">
        <Image src="/assets/images/shape/introShape1_3.png" alt="shape" width={58} height={58} />
      </div>
      <div className="absolute bottom-20 left-40 hidden xl:block animate-[pulse_3s_infinite]">
        <Image src="/assets/images/shape/introShape1_4.png" alt="shape" width={58} height={58} />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col-reverse xl:flex-row items-center gap-10">
          
          {/* Content (Left side on Desktop, Bottom on Mobile) */}
          <div className="w-full xl:w-7/12 mt-10 xl:mt-0">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-2 text-lg font-semibold mb-4 text-gray-700">
                <span dangerouslySetInnerHTML={{ __html: props.subtitle }} />
                <Image src="/assets/images/icon/fireIcon.svg" alt="fire" width={16} height={17} />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-gray-900">
                {props.title}
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {props.content}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href={props.btnurl}
                  className="bg-primary text-white px-8 py-4 rounded-md font-semibold flex items-center space-x-2 hover:bg-opacity-90 transition"
                >
                  <span>{props.btnname}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                     <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z" />
                  </svg>
                </Link>
                <Link
                  href={props.btn2url}
                  className="bg-white text-gray-800 border-2 border-gray-200 px-8 py-4 rounded-md font-semibold flex items-center space-x-2 hover:border-primary transition"
                >
                  <span>{props.btntwo}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                     <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z" />
                  </svg>
                </Link>
              </div>

              {/* Stats Box */}
              <div className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-lg shadow-sm border border-gray-100 max-w-lg items-center">
                <div className="flex -space-x-4">
                  {/* Simulate customers images */}
                  <Image src={props.cusimg} alt="customers" width={136} height={61} className="rounded-full shadow-sm" />
                </div>
                <div className="flex flex-col">
                  <h6 className="text-2xl font-bold">{props.cusnumber}</h6>
                  <p className="text-gray-500">{props.cuscontent}</p>
                </div>
                <div className="h-12 w-[1px] bg-gray-200 hidden sm:block mx-2"></div>
                <div className="flex flex-col items-center sm:items-start">
                  <h6 className="text-xl font-bold mb-1">{props.rating}</h6>
                  <div className="flex space-x-1 text-yellow-400">
                    {'★★★★★'}
                  </div>
                  <span className="text-gray-500 text-sm">{props.ratingcon}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Hero Image (Right side) */}
          <div className="w-full xl:w-5/12 relative">
            <div className="absolute -top-10 -left-10 z-0">
               <Image src="/assets/images/shape/introThumbShape1_1.png" alt="shape" width={624} height={624} className="opacity-50" />
            </div>
            <Image
              src={props.img}
              alt="Hero Illustration"
              width={726}
              height={709}
              className="relative z-10 w-full h-auto"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroBanner1;
