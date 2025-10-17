import Image from "next/image";
import Link from "next/link";

export default function UnderConstruction() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6">
        <div className="h-[150px] w-[150px]">
       <Image
              src="/bano-qabil.png"
              alt="Building Knowledge"
              width={256}
              height={256}
              className="w-full h-full object-contain drop-shadow-2xl"
              priority
            />
            </div>
      {/* Text */}
      <h1 className="text-2xl font-extrabold text-gray-800 mb-4">Under Construction</h1>
      <p className="mt-3 text-lg text-gray-600 max-w-md">
        This page is still being built! We&apos;re working hard to bring you something amazing. Check back soon!
      </p>

      {/* Button */}
      <Link
        href="/"
        className="mt-8 inline-block px-4 py-2 rounded-full bg-[#2C8E84] hover:bg-[#26857B] text-white text-lg font-semibold  transition-colors shadow-md"
      >
        Return to Homepage
      </Link>
    </div>
  );
}