import { ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";

export const About = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Navigation items
  const navItems = [
    { label: "HOME", hasDropdown: false, path: "/" },
    { label: "ABOUT", hasDropdown: false, path: "/about" },
    { label: "CONTACT", hasDropdown: false, path: "/contact" },
    { label: "PRODUCTS", hasDropdown: false, path: "/products" },
  ];

  // Core expertise areas
  const expertiseAreas = [
    "D&D and Supply of Cockpit Procedure Trainers/ Simulators (Civil / Military)",
    "Design Development of Full Mission Simulators (Military)",
    "Upgrading of Simulators (Civil / Military Aircraft)",
    "D&D / Systems Integration of Avionics Systems"
  ];

  return (
    <div className="flex flex-col w-full items-start relative bg-[#e4edf1] min-h-screen">
      {/* Fixed Navigation Header */}
      <header
        className="fixed w-full h-[70px] md:h-[88px] top-0 left-0 z-50"
        style={{
          backgroundImage: "url(/mask.svg)",
          backgroundSize: "100% 100%",
        }}
      >
        <div className="flex w-full h-[70px] md:h-[88px] items-start justify-center py-3 bg-[#22282a] backdrop-blur-[15px] backdrop-brightness-[100%]">
          <div className="flex items-center justify-between px-4 md:px-[21.88px] py-[5.47px] flex-1 self-stretch">
            {/* Logo */}
            <Link to="/" className="flex flex-col h-[40px] md:h-[52.55px] items-start justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-[100px] h-[40px] md:w-[200px] md:h-[52px] ml-[-0.38px] rounded-[9px]"
                  style={{
                    backgroundImage: "url(/logo.png)",
                    backgroundSize: "100% 100%",
                  }}
                />
                
              </div>
            </Link>

            {/* Desktop Navigation Menu */}
            <NavigationMenu className="hidden lg:flex absolute top-0 left-1/2 transform -translate-x-1/2 h-[63px]">
              <NavigationMenuList>
                {navItems.map((item, index) => {
                  const isActive = location.pathname === item.path;
                  return (
                  <NavigationMenuItem
                    key={index}
                    className={`h-[54.72px] flex items-center justify-center gap-[13.13px] pt-4 pb-4 px-[21.89px] rounded-[13.79px] overflow-hidden transition-all cursor-pointer ${
                      isActive ? "bg-[#52b788] border-2 border-[#52b788]" : "bg-transparent border-2 border-transparent hover:bg-[#394247] hover:border-[#394247]"
                    }`}
                  >
                    <Link to={item.path} className="flex items-center gap-[13.13px]">
                      <span className={`[font-family:'Martian_Mono',Helvetica] font-normal text-[17.7px] tracking-[-0.62px] leading-[20.8px] whitespace-nowrap ${
                        isActive ? "text-[#22282a] font-bold" : "text-[#b1ceb5]"
                      }`}>
                        {item.label}
                      </span>
                      {item.hasDropdown && (
                        <ChevronDownIcon className={`w-4 h-4 ${isActive ? "text-[#22282a]" : "text-[#b1ceb5]"}`} />
                      )}
                    </Link>
                  </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex flex-col">
                  <span className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg md:text-xl">
                    AeroTroniX
                  </span>
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-xs md:text-sm">
                    ATX Systems Pvt. Ltd.
                  </span>
                </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="border-[#394247] text-[#b1ceb5] hover:bg-[#394247]"
              >
                {isMobileMenuOpen ? (
                  <XIcon className="w-5 h-5" />
                ) : (
                  <MenuIcon className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Bottom border */}
          <div className="w-full h-px top-[69px] md:top-[87px] bg-[#3b414480] absolute left-0" />
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-[70px] left-0 right-0 bg-[#22282a] border-t border-[#3b414480] shadow-lg">
            <div className="flex flex-col py-4">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                return (
                <Link
                  key={index}
                  to={item.path}
                  className={`flex items-center justify-between px-6 py-3 mx-2 rounded-lg transition-all ${
                    isActive ? "bg-[#52b788] border-2 border-[#52b788]" : "hover:bg-[#394247]"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className={`[font-family:'Martian_Mono',Helvetica] font-normal text-base tracking-[-0.62px] ${
                    isActive ? "text-[#22282a] font-bold" : "text-[#b1ceb5]"
                  }`}>
                    {item.label}
                  </span>
                  {item.hasDropdown && (
                    <ChevronDownIcon className={`w-4 h-4 ${isActive ? "text-[#22282a]" : "text-[#b1ceb5]"}`} />
                  )}
                </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="w-full pt-[88px] bg-[#22282a]">
        {/* Hero Section */}
        <section className="relative w-full min-h-[60vh] flex items-center justify-center">
          <div className="absolute inset-0 bg-[url(/image.png)] bg-cover bg-center opacity-30" />
          
          <div className="flex flex-col items-center gap-6 md:gap-9 pt-16 md:pt-24 relative w-full px-4 md:px-8">
            <div className="flex items-start gap-[5.5px]">
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
                (
              </span>
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] leading-[17.5px] text-center">
                ABOUT ATX SYSTEMS PRIVATE LIMITED
              </span>
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
                )
              </span>
            </div>

            <div className="flex flex-col max-w-[1212.74px] items-center gap-4 md:gap-[15.31px]">
              <div className="w-full">
                <h1 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[83.2px] text-center tracking-[-2.63px] leading-tight lg:leading-[96.3px] max-w-[1098px] mx-auto">
                  Pioneering Aerospace Excellence Since 2017
                </h1>
              </div>

              <div className="w-full">
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[25.2px] text-center tracking-[0] leading-relaxed lg:leading-[41px] pb-[5.47px]">
                  ATX Systems Pvt. Ltd. : Your Trusted Partner in Aerospace and Defence Projects
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Overview Section */}
        <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px]">
          <Card className="bg-[#394247] rounded-[32.83px] overflow-hidden border-0">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <div className="flex flex-col gap-8 md:gap-12">
                <div className="text-center">
                  <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px] mb-6">
                    Who We Are
                  </h2>
                  <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[22px] leading-relaxed lg:leading-[35px] max-w-4xl mx-auto">
                    AeroTroniX (ATX Systems Pvt. Ltd.) is a MSME Unit Founded in the Year 2017, Engaged in the Business of Design, Development, Integration and Supply of Complex Computing Systems Involving Software and Hardware, Primarily for the Aerospace and Defence Domains.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8">
                  <div className="flex flex-col gap-4">
                    <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-xl md:text-2xl lg:text-[28px] tracking-[-0.45px] leading-tight">
                      Founded
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg md:text-xl lg:text-[24px] leading-relaxed">
                      2017
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-xl md:text-2xl lg:text-[28px] tracking-[-0.45px] leading-tight">
                      Experience
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg md:text-xl lg:text-[24px] leading-relaxed">
                      25+ Years Combined
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Core Expertise Section */}
        <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px] bg-[#92b0a0] rounded-[21.89px] mx-2">
          <div className="flex flex-col gap-12 md:gap-16">
            <div className="text-center">
              <div className="inline-flex items-start gap-[5.5px] mb-8">
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] opacity-60">
                  (
                </span>
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] text-center">
                  OUR CORE EXPERTISE
                </span>
                <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] opacity-60">
                  )
                </span>
              </div>
              
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px] mb-8">
                Areas of Excellence
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {expertiseAreas.map((area, index) => (
                <Card key={index} className="bg-[#b1ceb5] rounded-[20px] border-0">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-[#22282a] rounded-full flex items-center justify-center">
                        <span className="[font-family:'Martian_Mono',Helvetica] font-bold text-[#d5e1e7] text-sm">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="[font-family:'Inter',Helvetica] font-medium text-[#22282a] text-lg md:text-xl leading-relaxed">
                        {area}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Vision Statement Section */}
        <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px]">
          <Card className="bg-[#52b788] rounded-[32.83px] overflow-hidden border-0">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px] mb-8">
                Our Vision
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-xl md:text-2xl lg:text-[28px] leading-relaxed lg:leading-[42px] max-w-4xl mx-auto">
                Our Vision is to Provide Smart, Innovative and Competitive Technological Solutions for the Global Defence Industry.
              </p>
            </CardContent>
            
          </Card>
        </section>

         <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px]">
          <Card className="bg-[#52b788] rounded-[32.83px] overflow-hidden border-0">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px] mb-8">
                Our Mission
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#22282a] text-xl md:text-2xl lg:text-[28px] leading-relaxed lg:leading-[42px] max-w-4xl mx-auto">
                Our Vision is to Provide Smart, Innovative and Competitive Technological Solutions for the Global Defence Industry.
              </p>
            </CardContent>
            
          </Card>
        </section>

        {/* Experience Section */}
        <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px]">
          <div className="text-center">
            <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px] mb-8">
              Leadership Experience
            </h2>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-xl md:text-2xl lg:text-[28px] leading-relaxed lg:leading-[42px] max-w-4xl mx-auto">
              The Founder/Members of the Company Have Combined Work Experience of More Than 25 Years in the Field of Military Aviation and Defence Engineering, Bringing Unparalleled Expertise To Every Project.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full py-16 px-4 md:px-8 lg:px-[328.32px]">
          <Card className="bg-[#394247] rounded-[32.83px] overflow-hidden border-0">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[48px] tracking-[-2.63px] leading-tight lg:leading-[56px] mb-6">
                Ready to Work Together?
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[22px] leading-relaxed lg:leading-[35px] mb-8 max-w-3xl mx-auto">
                Get In Touch With Our Expert Team to Discuss Your Aerospace and Defence Requirements. We're Here to Provide Cost Advantage and Faster Delivery Solutions Tailored To Your Specific Needs.
              </p>
              <Link to="/contact">
                <Button className="bg-[#52b788] hover:bg-[#45a076] text-[#22282a] font-bold text-lg px-8 py-4 rounded-[16px] transition-colors">
                  Contact Us
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};