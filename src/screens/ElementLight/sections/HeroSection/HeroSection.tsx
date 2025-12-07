import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const HeroSection = (): JSX.Element => {
  // Statistics data for the cards
  const statsCards = [
    {
      number: "12",
      title: "Flight Simulators",
      image: "/Sim2.png",
    },
    {
      number: "25",
      title: "Domain Experts Deployed",
      image: "/DX.jpg",
    },
    {
      number: "12",
      title: "Systems Integration Completed",
      image: "/SI3.png",
    },
    {
      number: "100%",
      title: "Satisfied Customers",
      image: "/SatCus1.png",
    },
  ];

  return (
    <section className="w-full py-8 md:py-12 lg:py-16 px-4 md:px-8 bg-[#92b0a0] rounded-[21.89px]">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-12 lg:gap-16 pt-8 md:pt-12 lg:pt-20 pb-8 md:pb-12 lg:pb-24">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-16">
          {/* Main Heading */}
          <div className="text-center">
            <h1 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[83.8px] tracking-[-1.5px] md:tracking-[-2.63px] leading-tight xl:leading-[96.3px]">
              Our Company Expertise in Numbers
            </h1>
          </div>

          {/* Description */}
          <div className="text-center max-w-5xl px-4">
            <p className="[font-family:'Inter',Helvetica] font-medium text-[#394247] text-base md:text-lg lg:text-xl xl:text-[23px] leading-relaxed lg:leading-[32px] xl:leading-[37px]">
              ATX Brings a Wealth of Experience, a Strong Foundation of Successful Projects Delivery, and a Deep Understanding of Industry Demands. Over the Years, We Built Lasting Partnerships With Clients, Driven by Our Commitment to Quality, Innovation, and Timely Results. Our Team Comprises Skilled Professionals Specializing in Bespoke Solutions Meeting Real-World Challenges. From Womb to Tomb, Concept to Execution, We Combine Technical Expertise With a Customer-First Approach to Deliver Outcomes that Truly Make an Impact.
            </p>
          </div>
        </div>

        {/* Statistics Cards Grid */}
        <div className="w-full">
          {/* Mobile Layout - Single Column */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {statsCards.map((stat, index) => (
              <Card
                key={index}
                className="bg-[#92b0a0] rounded-[20px] overflow-hidden border-2 border-[#b1ceb5]"
              >
                <CardContent className="p-0 h-auto">
                  <div className="p-6 text-center">
                    <div className="[font-family:'Inter',Helvetica] font-bold text-[#22282a] text-4xl mb-2">
                      {stat.number}
                    </div>
                    <h3 className="[font-family:'Inter',Helvetica] font-medium text-[#394247] text-lg leading-tight">
                      {stat.title}
                    </h3>
                  </div>
                  <div
                    className="h-40 bg-cover bg-center"
                    style={{ backgroundImage: `url(${stat.image})` }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tablet and Desktop Layout */}
          <div className="hidden md:block">
            <div className="bg-[#b1ceb5] rounded-[32.83px] border-2 border-solid p-[2px]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-[2.84px]">
                {statsCards.map((stat, index) => (
                  <Card
                    key={index}
                    className="bg-[#92b0a0] rounded-[32.83px] overflow-hidden border-none h-[400px] lg:h-[500px]"
                  >
                    <CardContent className="p-0 h-full relative flex flex-col">
                      <div className="p-6 lg:p-8 z-10 relative flex-1 flex flex-col justify-center text-center">
                        <div className="[font-family:'Inter',Helvetica] font-bold text-[#22282a] text-4xl lg:text-5xl xl:text-6xl mb-4">
                          {stat.number}
                        </div>
                        <h3 className="[font-family:'Inter',Helvetica] font-medium text-[#394247] text-lg lg:text-xl xl:text-2xl leading-tight">
                          {stat.title}
                        </h3>
                      </div>
                      <div
                        className="h-48 lg:h-64 bg-cover bg-center"
                        style={{ backgroundImage: `url(${stat.image})` }}
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};