'use client';

import Image from 'next/image';

export default function LoginHeader() {
  return (
    <>
      <div className="w-full min-h-[30px] relative items-center bg-[#004165] px-4 sm:px-15 py-3">
          <Image src="https://i.postimg.cc/RC3RDCGt/Capture.jpg" width={103} height={42} className="" alt="logo" />
      </div>
    </>
  );
}
