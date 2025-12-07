import React from "react";
import { Separator } from "../../../../components/ui/separator";
import { Mail } from "lucide-react";

export const CallToActionSection = (): JSX.Element => {
  // Footer navigation data
  const footerNavigation = [
    {
      title: "Products",
      links: [
        { name: "EMS", href: "#" },
        { name: "SPOTLIGHT", href: "#", opacity: "opacity-60" },
      ],
    },
    {
      title: "Main",
      links: [
        { name: "ABOUT", href: "#" },
        { name: "CAREER", href: "#" },
        { name: "CONTACT", href: "#" },
        { name: "SERVICES", href: "#" },
      ],
    },
  ];

  // Social media icons
  const socialIcons = [
    { src: "/svg-5.svg", alt: "LinkedIn", type: "svg" },
    { icon: Mail, alt: "Email", type: "component" },
  ];

  return (
    <footer className="w-full py-8 px-2">
      <div className="w-full bg-[#22282a] rounded-[21.89px] relative">
        {/* Footer Navigation */}
        <div className="flex flex-col w-full items-start px-4 md:px-8 lg:px-[328.32px] py-0 pt-32 md:pt-48 lg:pt-[349px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-[8.8px] w-full">
            {footerNavigation.map((category, index) => (
              <div
                key={`category-${index}`}
                className="flex flex-col w-full lg:w-[242.61px] items-start gap-4 lg:gap-[10.94px] self-stretch"
              >
                <div className="flex flex-col items-start w-full">
                  <h3 className="w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg md:text-xl lg:text-[20.5px] tracking-[0] leading-tight lg:leading-[28.5px]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-col items-start w-full">
                  {category.links.map((link, linkIndex) => (
                    <div
                      key={`link-${linkIndex}`}
                      className="flex items-start w-full"
                    >
                      <a
                        href={link.href}
                        className={`inline-flex items-end justify-center pl-0 pr-[10.4px] pt-[8.32px] pb-[9.36px] rounded-[10.4px] hover:bg-[#394247] transition-colors ${link.opacity || ""}`}
                      >
                        <span className="w-fit mt-[-1.00px] [font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] text-center tracking-[-0.62px] leading-tight lg:leading-[20.8px] whitespace-nowrap">
                          {link.name}
                        </span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action and Social Media */}
        <div className="w-full px-4 md:px-8 lg:px-[328.32px] py-0 pt-32 md:pt-48 lg:pt-[762px]">
          <div className="w-full h-auto lg:h-[362.89px] relative">
            <div className="flex flex-col lg:flex-row w-full items-start gap-8 lg:gap-[2.84px]">
              {/* Heading */}
              <div className="flex flex-col items-start flex-1 grow">
                <div className="flex w-full flex-col items-start">
                  <div className="w-full relative">
                    <img src="Logo bottom final.png" alt="footer"/>
                    {/* <h2 className="w-full [font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-4xl md:text-6xl lg:text-[81.8px] tracking-[-2.63px] leading-tight lg:leading-[96.3px]">
                      AeroTroniX
                    </h2> */}
                  </div>
                  <div className="w-full mt-[-8px] lg:mt-[-17.5px] relative">
                    {/* <h2 className="w-full [font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-2xl md:text-3xl lg:text-[42.3px] tracking-[-2.63px] leading-tight lg:leading-[96.3px]">
                      ATX Systems Pvt. Ltd.
                    </h2> */}
                  </div>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex-1 grow relative">
                <div className="flex w-full items-end justify-start lg:justify-end">
                  <div className="inline-flex items-center">
                    <div className="inline-flex items-start gap-[5.5px]">
                      {socialIcons.map((icon, index) => (
                        <div
                          key={`social-${index}`}
                          className="flex flex-col max-w-[161.92px] w-12 h-12 lg:w-[50.33px] lg:h-[50.33px] items-center justify-center p-3 lg:p-[16.42px] bg-[#39424780] rounded-[10.94px] hover:bg-[#394247] transition-colors cursor-pointer"
                        >
                          {icon.type === "component" ? (
                            <icon.icon className="w-4 h-4 lg:w-[17.52px] lg:h-[17.52px] text-[#d5e1e7]" />
                          ) : (
                            <img
                              className="relative flex-1 w-4 lg:w-[17.52px] grow ml-[-0.01px] mr-[-0.01px]"
                              alt={icon.alt}
                              src={icon.src}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <Separator className="w-full mt-8 lg:mt-0 lg:top-[236px] bg-[#d5e1e7] opacity-10 lg:absolute h-px left-0" />

            {/* Footer Logo and Credits */}
            <div className="flex flex-col lg:flex-row w-full items-start lg:items-center justify-center pt-8 lg:pt-0 pb-8 lg:pb-[43.77px] px-0 lg:absolute lg:top-[281px] left-0">
              <div className="inline-flex flex-col items-center flex-1 grow">
                <div className="flex items-center gap-2">
                  <div
                    className="w-[100px] h-[40px] rounded-[9px]"
                    style={{
                      backgroundImage: "url(/75Years.png)",
                      backgroundSize: "100% 100%",
                    }}
                  />
                   <div
                    className="w-[100px] h-[40px] rounded-[9px]"
                    style={{
                      backgroundImage: "url(/logo.png)",
                      backgroundSize: "100% 100%",
                    }}
                  />
                  <div className="flex flex-col">
                    <span className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg">
                      AeroTroniX
                    </span>
                    <span className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm">
                      ATX Systems Pvt. Ltd.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};