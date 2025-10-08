import Image from "next/image";

export default function Banner() {
  return (
    <>
      <link href="https://fonts.cdnfonts.com/css/avenir" rel="stylesheet" />
    <div className="relative w-full h-[400px] sm:h-[450px] md:h-[400px] flex items-center justify-center overflow-hidden 
    bg-gradient-to-r from-[#227C78] to-[#66ADB1]" style={{ fontFamily: 'Avenir' }} >
    
    <div className="container mx-auto px-4 py-8 sm:py-10 flex flex-col items-center justify-center h-full text-white">
      
        {/* Logos Section */}
        <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
          {/* Alkhidmat Logo */}
          <div className="relative w-32 sm:w-40 md:w-48 h-16 sm:h-20 md:h-24">
            <Image
              src="/Footer-Logo.png"
              alt="Alkhidmat Foundation Pakistan"
              fill
              className="object-contain"
            />
          </div>

          {/* Divider */}
          <div className="h-16 sm:h-20 w-px bg-white/30"></div>

          {/* Bano Qabil Logo */}
          <div className="relative w-32 sm:w-40 md:w-48 h-16 sm:h-20 md:h-24">
            <Image
              src="/bano-qabil(footer).png"
              alt="Bano Qabil Pakistan"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl mb-2 text-center tracking-wide">
          BANO QABIL
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl tracking-widest mb-1 text-center">
          P A K I S T A N
        </p>

        {/* Tagline */}
        <p className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 sm:mb-8 text-center">
          DISCOVER SKILLS THAT SHAPE TOMORROW
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6">
          <button className="bg-[#1a5f5c]  text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition-all duration-300 shadow-lg">
            IT TRAINING
          </button>

          <button className="bg-[#1a5f5c] text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition-all duration-300 shadow-lg">
            CAREER ENABLEMENT
          </button>

          <button className="bg-[#1a5f5c] text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-2  rounded-lg text-sm sm:text-base md:text-lg font-semibold transition-all duration-300 shadow-lg">
            STARTUP FUNDING
          </button>
        </div>
      </div>
    </div>
    </>
  );
}

