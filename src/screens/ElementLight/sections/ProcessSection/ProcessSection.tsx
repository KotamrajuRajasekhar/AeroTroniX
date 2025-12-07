import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";

export const ProcessSection = (): JSX.Element => {
  const [selectedTab, setSelectedTab] = React.useState("avionics");

  // Define the service tabs data
  const serviceTabs = [
    {
      id: "avionics",
      title: "AVIONICS D&D",
      icon: "/6752eb5f691796371f775ca9-coins-svg.svg",
      bgColor: "bg-[#fbcdcd]",
      content: {
        title: "Avionics\nDesign & Development",
        description:
          "ATX Provides D&D and fabrication of Avionics Systems viz. Electronic Control Systems, Flight Instrumentation Navigation and Control Systems, Flight Instrumentation and Imaging Systems.",
        image: "/ADD2.png",
      },
    },
    {
      id: "simulation",
      title: "SIMULATION SYSTEMS",
      icon: "/6752eb8f589e8997cda73fcb-casg-svg.svg",
      bgColor: "bg-[#fee09f]",
      active: true,
      content: {
        title: "Simulation\nSystems",
        description:
          "ATX Provides Simulation Solutions towards Operation, Maintenance, and Training across various domains viz. Aircraft, Ship, Railways, Transportation and Defence Equipment.",
        image: "/Sim2.png",
      },
    },
    {
      id: "integration",
      title: "SYSTEMS INTEGRATION",
      icon: "/6752eb8f355c535a4270b03c-stack-svg.svg",
      bgColor: "bg-[#e3ffd1]",
      content: {
        title: "Systems\nIntegration",
        description:
          "ATX offers System Integration Services towards Safety and Mission Critical Software for applications in Airborne Systems and Weapon Systems.",
        image: "/SI1.jpg",
      },
    },
    {
      id: "system certification",
      title:"SYSTEM CERTFICATION",
      icon:"/6752eb8f355c535a4270b03c-stack-svg.svg",
      bgColor:"bg-[#FED1FF]",
      content: {
        title: "Systems\nCertification",
        description:
        "ATX offers Independent Verification and Validation Services towards Safety and Mission Critical Software for applications in Airborne Systems and Weapon Systems.",
        image:"/SC1.png",
      }
    },

    {
      id: "ai and cyber systems",
      title: "AI AND CYBER SYSTEMS",
      icon: "/6752eb8fa121f6a1309c0af2-atom-svg.svg",
      bgColor: "bg-[#9bf7ff]",
      content: {
        title: "AI and Cyber Systems",
        description:
          "ATX delivers AI-driven solutions designed to invest in the right systems, adopt responsible practices and stay future ready.",
        image: "/AI1.png",
      },
    },
  ];

  return (
    <section className="w-full py-8 px-4 relative">
      <Card className="w-full bg-[#92b0a0] rounded-[21.89px] overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col items-start gap-12 md:gap-16 lg:gap-[91.91px] px-4 md:px-8 lg:px-[328.32px] pt-32 md:pt-48 lg:pt-[222px] pb-8">
            {/* Header Section */}
            <div className="flex flex-col items-center gap-8 md:gap-12 lg:gap-[65.65px] w-full">
              <div className="inline-flex items-start gap-[5.5px]">
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] opacity-60">
                  (
                </span>
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] text-center">
                  SERVICES WE PROVIDE
                </span>
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] opacity-60">
                  )
                </span>
              </div>

              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-4xl md:text-6xl lg:text-[82.8px] text-center tracking-[-2.63px] leading-tight lg:leading-[96.3px]">
                What We Do?
              </h2>
            </div>

            {/* Tabs Section */}
<Tabs value={selectedTab} onValueChange={setSelectedTab} defaultValue="avionics" className="w-full">
<TabsList className="flex flex-row w-full h-auto bg-transparent gap-[2.8px] p-0 transition-all duration-300">
  {serviceTabs.map((tab) => {
    const isActive = tab.id === selectedTab;

    return (
      <TabsTrigger
        key={tab.id}
        value={tab.id}
        onClick={() => setSelectedTab(tab.id)}
        className={`flex items-center gap-3 md:gap-[16.41px] p-3 md:p-[5.47px] rounded-[21.89px] h-auto md:h-[77px] transition-all duration-300 ease-in-out
          ${isActive ? "flex-[2] bg-[#b1ceb5] bg-opacity-40" : "flex-[1] bg-[#b1ceb566]"}
          justify-start overflow-hidden min-w-[0px]`}
      >
        {/* Icon Container */}
        <div
          className={`flex w-12 h-12 md:w-[65.65px] md:h-[65.65px] items-center justify-center ${tab.bgColor} rounded-[16.42px] flex-shrink-0`}
        >
          <img
            className="w-6 h-6 md:w-[29.53px] md:h-[29.53px]"
            alt={tab.title}
            src={tab.icon}
          />
        </div>

        {/* Always render label but let it truncate */}
        <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#394247] text-sm md:text-[16.1px] tracking-[-1.35px] leading-tight md:leading-[19.3px] text-left whitespace-nowrap overflow-hidden text-ellipsis transition-all duration-300 w-full">
          {tab.title}
        </span>
      </TabsTrigger>
    );
  })}
</TabsList>

              {/* Tab Content */}
              <div className="mt-4 md:mt-0 h-auto md:h-[600px] lg:h-[774px] rounded-[21.89px] bg-[#b1ceb5] overflow-hidden">
                {serviceTabs.map((tab) => (
                  <TabsContent key={tab.id} value={tab.id} className="m-0 h-full">
                    <div className="flex flex-col md:flex-row h-full">
                      <div className="flex flex-col w-full md:w-[374.41px] p-6 md:pl-[98.5px] md:py-[109.44px]">
                        <div className="flex flex-col gap-4 md:gap-[16.4px]">
                          <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-2xl md:text-3xl lg:text-[36.8px] tracking-[-1.53px] leading-tight lg:leading-[42.1px] whitespace-pre-line">
                            {tab.content.title}
                          </h3>
                          <p className="[font-family:'Inter',Helvetica] font-medium text-[#394247] text-base md:text-lg lg:text-[22.6px] leading-relaxed lg:leading-[37px]">
                            {tab.content.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex-1 flex items-end justify-end pt-6 md:pt-[109.44px]">
                        <div className="w-full md:w-[698.92px] h-64 md:h-[400px] lg:h-[664.73px]">
                         {/* <div className="w-full h-full bg-[url(/ADD2.png)] bg-cover bg-center rounded-lg md:rounded-none" /> */}
                         <div className="w-[30rem] h-[60rem] bg-fit bg-center rounded-lg md:rounded-none" style={{ backgroundImage: `url(${tab.content.image})` }} />
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};