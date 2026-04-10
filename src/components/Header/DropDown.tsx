"use client";
import { useState } from 'react';

export default function DropDown({ children }: { children: React.ReactNode }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const handelMobileToggle = () => {
    setMobileToggle(!mobileToggle);
  };
  return (
    <>
      <span
        className="ml-2 cursor-pointer lg:hidden absolute top-0 right-0 p-2 text-xl"
        onClick={handelMobileToggle}
      >
        {mobileToggle ? '-' : '+'}
      </span>
      <div className={`${mobileToggle ? 'block' : 'hidden'} lg:group-hover:block lg:absolute lg:top-full lg:left-0 lg:bg-white lg:shadow-xl lg:rounded-md lg:py-2 lg:min-w-[200px] z-50 transition-all duration-300`}>
        {children}
      </div>
    </>
  );
}
