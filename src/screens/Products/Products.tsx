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

interface Product {
  id: number;
  title: string;
  description: string;
  details: string;
  features: string[];
}

export const Products = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "HOME", hasDropdown: false, path: "/" },
    { label: "ABOUT", hasDropdown: false, path: "/about" },
    { label: "CONTACT", hasDropdown: false, path: "/contact" },
    { label: "PRODUCTS", hasDropdown: false, path: "/products" },
  ];

  const products: Product[] = [
     {
      id: 1,
      title: "Full Mission Simulators",
      description: "Complete Mission Simulation Systems for Military Aircraft Training and Operations.",
      details: "Full Mission Simulators (FMS) represent the pinnacle of aviation training technology. Our FMS solutions provide 360-degree visual systems, motion platforms, and comprehensive scenario programming. Designed specifically for military applications, they deliver unparalleled realism and training effectiveness. Each system is customized to meet specific operational requirements.",
      features: [
        "360-degree visual display system",
        "Motion platform capabilities",
        "Comprehensive scenario library",
        "Real-time weather simulation",
        "Advanced threat simulation systems"
      ]
    },
     {
      id: 2,
      title: "Simulator Upgrade Solutions",
      description: "Modernization and Upgrade Services for Existing Flight Training Simulators.",
      details: "Keep your existing simulator fleet current with our comprehensive upgrade solutions. We specialize in upgrading both civil and military simulators with the latest avionics, graphics, and performance systems. Our upgrade approach minimizes downtime while maximizing training effectiveness and extending simulator lifecycle.",
      features: [
        "Avionics modernization",
        "Graphics system upgrades",
        "Performance enhancement",
        "Compatibility assessment",
        "Minimal downtime implementation"
      ]
    },
    {
      id: 3,
      title: "Cockpit Procedure Trainers (CPTs)",
      description: "Advanced Flight Training Simulators for Civil and Military Aircraft Cockpit Procedures.",
      details: "Our Cockpit Procedure Trainers (CPT) are designed to provide comprehensive training for pilots and crew members. These simulators replicate realistic cockpit environments and procedures, enabling trainees to practice normal operations, emergency procedures, and system management in a safe and controlled environment. Our CPTs are certified for both civil and military applications.",
      features: [
        "Full cockpit layout replication",
        "Real-time system simulation",
        "Comprehensive emergency procedure training",
        "Multi-crew coordination capabilities",
        "Advanced instructor controls"
      ]
    },
   
   
    {
      id: 4,
      title: "Avionics Systems Integration",
      description: "Expert Integration of Advanced Avionics Systems for Simulation Platforms.",
      details: "Our avionics systems integration services ensure that your training platform incorporates the latest technology and procedures. We specialize in integrating modern glass cockpit systems, flight management systems, and emerging avionics technologies. Each integration is thoroughly tested to ensure accuracy and reliability.",
      features: [
        "Glass cockpit integration",
        "Flight management systems",
        "Navigation system integration",
        "Systems testing and validation",
        "Custom integration solutions"
      ]
    },
    {
      id: 5,
      title: "GFRP Full Domes with Gantry",
      description: "Transportable Glass Fiber Reinforced Plastic full Domes with Gantry for Visual Display Environment.",
      details: "Our Glass Fiber Reinforced Plastic (GFRP) full Domes with Gantry are ideal setup for the Clients Out-of-the-Window Visual Displays enhancing training capabilities. Upto 11 Projectors can be fitted on the Gantry. The Domes and Gantry are transportable offering flexible deployment options for the users. Ideal for realistic and distributed training networks. Totally Indigenous Product with all raw materials 'Made in India'",
      features: [
        "Dome Consists of 8 segments (6 Side + 2 Top segments) with each segment weighing ~110kgs",
        "No Buckle and No Deform in the Contour of the Dome",
        "Offers 300° Horizontal FOV as seen from DEP",
        "GFRP Epoxy Skin Thickness of 5.0 to 5.2 mm",
        "Dome and Gantry are Transportable"
      ]
    },
    {
      id: 6,
      title: "GFRP Screen Panel",
      description: "GFRP Screen Panels are Ideal for Projecting Visuals for Meeting Realistic Pilot Simulation Training Needs.",
      details:"GFRP Screen Panels are used for displaying skew-angle projection of the external visual situation image. The number of fiber glass panels can be fitted as per customers requirement to cover bespoke FOV. The Screen Panels can be used for customer required aircraft variant, unique operational scenarios, or specialized mission requirements.",
      features: [
        "Dimensions of Screen Panel: 14 Ft (L) X 4 Ft (W) with flange of 80 mm",
        "Weight of Screen Panel ~66 Kgs",
        "Number of Screen Panels can be attached horizontally as per customer FOV requirement",
        "Offers 40° Vertical FOV",
        "Screen Panels are transportable",
      ]
    }
  ];

  // Removed toggle function - now uses navigation to ProductDetail page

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
                        <span
                          className={`[font-family:'Martian_Mono',Helvetica] font-normal text-[17.7px] tracking-[-0.62px] leading-[20.8px] whitespace-nowrap ${
                            isActive ? "text-[#22282a] font-bold" : "text-[#b1ceb5]"
                          }`}
                        >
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
                    <span
                      className={`[font-family:'Martian_Mono',Helvetica] font-normal text-base tracking-[-0.62px] ${
                        isActive ? "text-[#22282a] font-bold" : "text-[#b1ceb5]"
                      }`}
                    >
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
      <main className="w-full pt-[88px] bg-[#22282a] pb-16">
        {/* Page Header */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-12 md:py-16 lg:py-20">
          <div className="flex flex-col items-start gap-4">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-[#d5e1e7] text-4xl md:text-5xl lg:text-6xl tracking-[-2.63px] leading-tight">
              Our Products
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl">
              Comprehensive Simulation Solutions and Avionics Integration Designed for Operational Excellence and Advanced Pilot Training Needs
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="flex flex-col h-full">
                <Card className="w-full h-full bg-[#394247] border-[#5f6f77] rounded-[16px] overflow-hidden flex flex-col hover:border-[#52b788] transition-all duration-300">
                  <CardContent className="p-6 flex flex-col h-full justify-between">
                    {/* Product Title */}
                    <div className="flex flex-col gap-3">
                      <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-xl md:text-2xl leading-tight">
                        {product.title}
                      </h2>
                      <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm md:text-base leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Expanded Details */}
                    {/* Removed - now displays on ProductDetail page */}

                    {/* Toggle Button */}
                    <Link
                      to={`/products/${product.id}`}
                      className="mt-6 flex items-center justify-between w-full px-4 py-2 bg-[#52b788] hover:bg-[#45a278] rounded-[8px] transition-colors cursor-pointer"
                    >
                      <span className="[font-family:'Inter',Helvetica] font-semibold text-[#22282a] text-sm md:text-base">
                        Learn More
                      </span>
                      <ChevronDownIcon className="w-4 h-4 text-[#22282a]" />
                    </Link>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-12 md:py-16">
          <Card className="flex flex-col min-h-[300px] md:min-h-[350px] p-[5.47px] bg-[#52b788] rounded-[32.83px] border-0 relative">
            <div className="absolute w-full h-full -top-1.5 -left-1.5 rounded-[38.3px] border border-solid border-[#5f6f77]" />

            <CardContent className="flex flex-col items-center justify-center gap-6 pt-12 pb-12 px-6 md:px-14 w-full text-center relative">
              <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#22282a] text-3xl md:text-4xl lg:text-5xl tracking-[-2.63px] leading-tight">
                Interested in Our Solutions?
              </h2>

              <p className="[font-family:'Inter',Helvetica] font-normal text-[#394247] text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl">
                Contact Us Today to Learn More About How Our Products Can Transform Your Training Operations
              </p>

              <Link
                to="/contact"
                className="px-8 py-3 bg-[#22282a] hover:bg-[#1a1f21] rounded-lg transition-colors"
              >
                <span className="[font-family:'Inter',Helvetica] font-semibold text-[#52b788] text-base md:text-lg">
                  Get in Touch
                </span>
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Products;
