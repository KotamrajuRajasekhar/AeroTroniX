import { ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { ProcessSection } from "./sections/ProcessSection";
import { VisionSection } from "./sections/VisionSection";
import { HeroSection } from "./sections/HeroSection";
import {Link, useLocation} from "react-router-dom"
export const ElementLight = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Review cards data for the carousel
  const reviewCards = [
    {
      rating: 5,
      title: "Excellent Service",
      review: "Their service is brilliant! I really hope some of them are now using your service.",
    },
    {
      rating: 5,
      title: "Good quality engineering",
      review: "We are very happy with quality of service and products.",
    },
    {
      rating: 4,
      title: "Fantastic service",
      review: "I'm really appreciating the quality and service. The experience is outstanding.",
    },
  ];

  // Updated navigation items
  const navItems = [
    { label: "HOME", hasDropdown: false, path: "/"},
    { label: "ABOUT", hasDropdown: false, path: "/about"},
    { label: "CONTACT", hasDropdown: false, path: "/contact"},
    { label: "PRODUCTS", hasDropdown: false, path: "/products"},
  ];

  // Helper function to render stars
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-lg ${index < rating ? "text-yellow-400" : "text-gray-400"}`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <div className="flex flex-col w-full items-start relative bg-[#e4edf1]">
      {/* Main content container */}
      <div className="relative w-full bg-[#22282a]">
        {/* Vision Section */}
        <VisionSection />

        {/* Customer reviews section */}
{/* Customer reviews section */}
<section className="flex flex-col w-full items-start pt-2 pb-11 px-2">
  <div className="w-full rounded-[21.89px]">
    <div className="flex flex-col w-full items-start px-4 md:px-8 lg:px-[328.32px] py-0 relative top-[88px]">
      <div className="relative w-full h-[17.5px] overflow-hidden">
        
      </div>
    </div>
  </div>

  {/* Review cards carousel */}
  <div className="w-full relative overflow-hidden">
    <div className="flex w-full items-start relative">
      <div className="flex items-start relative flex-1 self-stretch">

        {/* First carousel row */}
        <div className="inline-flex items-start gap-4 md:gap-6 lg:gap-8 py-[2.19px] relative self-stretch animate-scroll">
          {reviewCards.map((review, index) => (
            <div
              key={`review-1-${index}`}
              className="relative w-[300px] md:w-[350px] lg:w-[400px] h-[180px] md:h-[200px] lg:h-[220px] flex-shrink-0"
            >
              <Card className="w-full h-full bg-[#394247] border-[#5f6f77] rounded-[16px] overflow-hidden">
                <CardContent className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 mb-3">
                      {renderStars(review.rating)}
                    </div>
                    <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg mb-2">
                      "{review.title}"
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm leading-relaxed">
                      {review.review}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Second carousel row (for scroll animation loop) */}
        <div className="inline-flex items-start gap-4 md:gap-6 lg:gap-8 py-[2.19px] relative self-stretch animate-scroll">
          {reviewCards.map((review, index) => (
            <div
              key={`review-2-${index}`}
              className="relative w-[300px] md:w-[350px] lg:w-[400px] h-[180px] md:h-[200px] lg:h-[220px] flex-shrink-0"
            >
              <Card className="w-full h-full bg-[#394247] border-[#5f6f77] rounded-[16px] overflow-hidden">
                <CardContent className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 mb-3">
                      {renderStars(review.rating)}
                    </div>
                    <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-lg mb-2">
                      "{review.title}"
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm leading-relaxed">
                      {review.review}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Gradient overlay for carousel */}
    <div className="absolute w-full h-[180px] md:h-[200px] lg:h-[220px] top-0 left-0 bg-[linear-gradient(331deg,rgba(34,40,42,1)_0%,rgba(34,40,42,0)_25%,rgba(34,40,42,0)_75%,rgba(34,40,42,1)_100%)]" />
  </div>
</section>


        {/* Process Section */}
        <ProcessSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Hero Section */}
        <HeroSection />

        {/* Call to Action Section */}
        <CallToActionSection />

        {/* Book a Meeting CTA */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-8">
          <Card className="flex flex-col min-h-[400px] md:min-h-[500px] lg:min-h-[525.31px] p-[5.47px] bg-[#52b788] rounded-[32.83px] border-0 relative">
            <div className="absolute w-full h-full -top-1.5 -left-1.5 rounded-[38.3px] border border-solid border-[#5f6f77]" />

            <CardContent className="flex flex-col lg:flex-row items-center lg:items-end justify-center gap-4 pt-8 md:pt-11 pb-12 md:pb-20 px-6 md:px-14 w-full">
              <div className="flex flex-col items-start lg:pr-[149.5px] flex-1 self-stretch">
                <div className="flex pt-3 pb-0 self-stretch w-full flex-col items-start">
                  <div className="flex flex-col items-start pb-3 self-stretch w-full">
                    <h2 className="self-stretch [font-family:'Inter',Helvetica] font-normal text-[#22282a] text-3xl md:text-5xl lg:text-[62.4px] tracking-[-2.63px] leading-tight lg:leading-[72.2px]">
                      Reach Us
                    </h2>
                  </div>

                  <div className="flex flex-col items-start pb-3 self-stretch w-full -mt-3">
                    <h2 className="self-stretch [font-family:'Inter',Helvetica] font-normal text-[#22282a] text-3xl md:text-5xl lg:text-[63.8px] tracking-[-2.63px] leading-tight lg:leading-[72.2px]">
                     
                    </h2>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full lg:w-[373.78px] items-start">
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#394247] text-base md:text-lg lg:text-[20.2px] leading-relaxed lg:leading-[30.6px]">
                  Maximize the Transformative Power of AeroTroniX Solutions.
                  {/* <br className="hidden md:block" /> */}
                  
                  <br className="hidden md:block" />
                   Your journey to Aerospace
                  <br className="hidden md:block" />
                  Excellence Begins Here.
                </p>
              </div>
            </CardContent>

            <div className="flex max-w-full h-auto lg:h-[131.31px] items-start gap-[5.47px] w-full rounded-[27.36px] overflow-hidden">
              <div className="flex items-center pl-6 md:pl-12 lg:pl-[57.57px] flex-1 self-stretch bg-[#22282a] rounded-[27.36px] py-4 lg:py-0">
                <div className="inline-flex flex-col items-start">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-2xl md:text-3xl lg:text-[45px] tracking-[-1.87px] leading-tight lg:leading-[60.6px] whitespace-nowrap">
                    Enter your email
                  </span>
                </div>
              </div>

              <div className="flex w-16 h-16 md:w-20 md:h-20 lg:w-[131.31px] lg:h-[131.31px] items-center justify-center bg-[#22282a] rounded-[27.36px]">
                <img
                  className="w-6 h-5 md:w-8 md:h-6 lg:w-[45.95px] lg:h-[35.45px]"
                  alt="Arrow icon"
                  src="/svg-1.svg"
                />
              </div>
            </div>
          </Card>
        </section>
      </div>

      {/* Fixed Navigation Header */}
      <header
        className="fixed w-full h-[70px] md:h-[88px] top-0 left-0 z-50"
        style={{
          backgroundImage: "url(/mask.svg)",
          backgroundSize: "100% 100%",
        }}
      >
        <div className="flex w-full h-[100px] md:h-[88px] items-start justify-center py-3 bg-[#22282a] backdrop-blur-[15px] backdrop-brightness-[100%]">
          <div className="flex items-center justify-between px-4 md:px-[21.88px] py-[5.47px] flex-1 self-stretch">
            
            <div className="flex flex-col h-[40px] md:h-[52.55px] items-start justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-[100px] h-[50px] md:w-[200px] md:h-[52px] ml-[-0.38px] rounded-[9px]"
                  style={{
                    backgroundImage: "url(/logo.png)",
                    backgroundSize: "100% 100%",
                  }}
                />
                
              </div>
            </div>

            {/* Desktop Navigation Menu */}
      <NavigationMenu className="hidden lg:flex absolute top-3.5 left-1/2 transform -translate-x-1/2 h-[63px]">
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
    </div>
  );
};