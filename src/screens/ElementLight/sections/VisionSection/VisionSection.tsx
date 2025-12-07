import React from "react";

export const VisionSection = (): JSX.Element => {
  // Data for the vision section
  const visionData = {
    badge: "AEROSPACE AND SYSTEMS ENGINEERING CONSULTANTS",
    heading: "Designing Smarter Skies and Intelligent Systems",
    subheading:
      "Over 25 Years of Practical Domain Expertise in Aerospace and Defence Projects",
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url(/image.png)] bg-cover bg-center animate-sunrise" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a88] to-transparent animate-fadeOut" />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center gap-6 md:gap-9 pt-[280px] md:pt-[320px] lg:pt-[360px] relative w-full px-4 md:px-8">
        <div className="flex items-start gap-[5.5px]">
          <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
            (
          </span>
          <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] leading-[17.5px] text-center">
            {visionData.badge}
          </span>
          <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
            )
          </span>
        </div>

        <div className="flex flex-col max-w-[1212.74px] items-center gap-4 md:gap-[15.31px]">
          <div className="w-full">
            <h1 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[83.2px] text-center tracking-[-2.63px] leading-tight lg:leading-[96.3px] max-w-[1098px] mx-auto">
              {visionData.heading}
            </h1>
          </div>

          <div className="w-full">
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[25.2px] text-center tracking-[0] leading-relaxed lg:leading-[41px] pb-[5.47px]">
              {visionData.subheading}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
