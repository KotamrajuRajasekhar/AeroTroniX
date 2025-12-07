import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const FeaturesSection = (): JSX.Element => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const features = [
    {
      // id: "01",
      title: "Proven Expertise",
      description:
        "Rich Domain Expertise in Vast Software and Integrating Systems in Aerospace and Defence Fields with Excellent Track Record of Successful Project Completion and Delivery.\n\nCapable of Developing Complete Back-end, Middleware and Front-end SW for Integrating New Systems on Existing Platforms.\n\nHands-on Experience of Complex Integration Solutiions for Airborne Platforms.\n\nExpertise to Handle All Types of Avionics Integration in Different Environments.",
      imagePath: "/Sim3.png",
      isReversed: false,
    },
    {
      // id: "02",
      title: "Innovation Focus",
      description:
        "Cutting Edge Research and Development Capabilities Driving the Future of Aerospace and Defence Technology.\n\nFamiliar With Operational Implications and End User Perspectives.\n\nFull Knowledge of Applicable Industry Standards and Compliance Requirements.\n\nATX is AS 9100D and ISO 9001:2015 Certified MSME.",
      imagePath: "/Sim4.jpg",
      isReversed: true,
    },
    //  {
      //id: "AS 9100D and ISO 9001:2015 Certified Company",
      //title: "Quality Assurance\n",
      //description:
       // "Rigorous testing and quality\ncontrol processes ensuring the\nhighest safety and performance\nstandards",
      //imagePath: "/image-4.png",
      //isReversed: false,
    // },
    {
      // id: "04",
      title: "One Stop Solution Provider",
      description:
        "ATX Stands as a Complete One-Stop Solution Provider, Delivering End-To-End Services that Seamlessly Integrate Current Technology, Expert Engineering, and Dependable Support.\n\nFrom Initial Consultation and Design to Implementation, Testing, and Long-Term Maintenenace, Every Requirement is Met Under a Single Roof.\n\nWith Multidisciplinary Expertise and Customer-Centric Approach, We Simplify Complex Challenges, Reduce Coordination Efforts, and Deliver Solutions that are Efficient, Reliable, and Future-Ready.",
      imagePath: "/Sim5.jpg",
      isReversed: true,
      isWider: true,
    },
  ];

  // Intersection Observer to animate cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.classList.add("opacity-100", "translate-y-0");
            target.classList.remove("opacity-40", "translate-y-4");
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="flex flex-col items-center justify-center w-full py-8 md:py-16 px-4 bg-[#22282a] rounded-[21.89px]">
      <div className="flex flex-col max-w-6xl w-full gap-8 md:gap-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-8 md:gap-16">
          <div className="inline-flex items-start gap-[5.5px]">
            <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
              (
            </span>
            <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] leading-[17.5px] text-center">
              RESEARCH, DEVELOP, INNOVATE, IMPROVE
            </span>
            <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
              )
            </span>
          </div>

          <div className="flex flex-col items-center gap-4 text-center px-4">
            <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[83.2px] tracking-[-2.63px] leading-tight lg:leading-[96.3px] text-center">
              Why Choose Us?
            </h2>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[25.2px] tracking-[0] leading-relaxed lg:leading-[41px] text-center">
              Our Focus is to Povide Innovative, Cost Effective End-to-End System,
            </p>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[25px] tracking-[0] leading-relaxed lg:leading-[41px] text-center mt-[-3px] lg:mt-[-5.47px]">
              Fast Engineering Solutions and Consultancy Services.
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="flex flex-col gap-8 md:gap-16 w-full">
          {features.map((feature, index) => (
            <div
              // key={feature.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="relative w-full transition-all duration-1000 ease-in-out opacity-40 translate-y-4"
            >
              <Card className="bg-[#394247] rounded-[32.83px] overflow-hidden border-0">
                <CardContent className="p-[2.85px]">
                  <div
                    className={`flex flex-col ${
                      feature.isReversed ? "md:flex-row-reverse" : "md:flex-row"
                    } items-start`}
                  >
                    <div
                      className={`flex flex-col justify-center w-full ${
                        feature.isWider ? "md:w-[414px]" : "md:w-[374px]"
                      }`}
                    >
                      <div
                        className={`flex flex-col justify-between p-6 md:p-8 lg:p-12 h-full ${
                          feature.isWider
                            ? "lg:py-12 lg:px-12"
                            : "lg:pt-[43.47px] lg:pb-[45.1px] lg:px-[44.46px]"
                        }`}
                      >
                        <div className="flex flex-col gap-2">
                          <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg md:text-xl lg:text-[20.7px] tracking-[-0.45px] leading-tight lg:leading-[29px] whitespace-pre-line">
                            {feature.title}
                          </h3>
                          <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-base md:text-lg lg:text-[18.1px] tracking-[0] leading-relaxed lg:leading-[27.7px] whitespace-pre-line">
                            {feature.description}
                          </p>
                        </div>
                        <div className="[font-family:'Martian_Mono',Helvetica]  text-[#ffffff] text-sm md:text-xl lg:text-[18.1px] tracking-[-0.99px] leading-tight lg:leading-[29.6px] mt-4 opacity-100">
                          {feature.id}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-full ${
                        feature.isWider ? "md:w-[828px]" : "md:w-[748px]"
                      } bg-[#22282a] rounded-[30.21px] overflow-hidden`}
                    >
                      <div className="relative">
                        <div className="flex justify-center items-center absolute inset-4 z-10">
                          {/* <img
                            className="w-16 h-16 md:w-20 md:h-20 lg:w-[85.85px] lg:h-[87.55px]"
                            
                            src="/6762a102835ae317c26908df-pattern--dark-modee-svg.svg"
                          /> */}
                        </div>
                        <div
                          className={`h-64 md:h-80 ${
                            feature.isWider ? "lg:h-[650px]" : "lg:h-[650px]"
                          } bg-cover bg-center`}
                          style={{
                            backgroundImage: `url(${feature.imagePath})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="absolute w-full h-full top-0 left-0 bg-[#22282a] opacity-[0.58] rounded-[32.83px] pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
