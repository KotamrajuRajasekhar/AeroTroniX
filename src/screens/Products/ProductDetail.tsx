import { ChevronDownIcon, MenuIcon, XIcon, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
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
  fullDescription: string;
  image: string;
  images: string[];
}

export const ProductDetail = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { productId } = useParams();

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
      description: "Complete mission simulation systems for military aircraft training and operations.",
      details: "Full Mission Simulators (FMS) represent the pinnacle of aviation training technology.",
      fullDescription: "Full Mission Simulators (FMS) represent the pinnacle of aviation training technology. Our FMS solutions provide 360-degree visual systems, motion platforms, and comprehensive scenario programming. Designed specifically for military applications, they deliver unparalleled realism and training effectiveness.\n\nEach FMS is customized to meet specific operational requirements and includes:\n• 360-degree visual display system with high-resolution graphics\n• Advanced motion platform for realistic flight dynamics\n• Comprehensive scenario library covering all mission types\n• Real-time weather and environmental simulation\n• Advanced threat simulation systems\n• Multi-crew coordination and communication systems\n• Complete avionics and navigation system integration\n• Performance analysis and debriefing tools\n\nOur FMS solutions have been deployed by military organizations globally, providing critical training for combat operations and mission planning. The systems deliver training effectiveness that translates directly to operational readiness.",
      features: [
        "360-degree visual display system",
        "Motion platform capabilities",
        "Comprehensive scenario library",
        "Real-time weather simulation",
        "Advanced threat simulation systems"
      ],
      image: "/products/dome1.jpg",
      images: [
        "/products/dome1.jpg",
        "/products/fms-2.jpg",
        "/products/fms-3.jpg",
        "/products/fms-4.jpg"
      ]
    },
    {
      id: 2,
      title: "Simulator Upgrade Solutions",
      description: "Modernization and upgrade services for existing flight training simulators.",
      details: "Keep your existing simulator fleet current with our comprehensive upgrade solutions.",
      fullDescription: "Keep your existing simulator fleet current with our comprehensive upgrade solutions. We specialize in upgrading both civil and military simulators with the latest avionics, graphics, and performance systems. Our upgrade approach minimizes downtime while maximizing training effectiveness and extending simulator lifecycle.\n\nOur upgrade services include:\n• Avionics modernization for current generation systems\n• Graphics system upgrades for enhanced visual fidelity\n• Performance enhancement through hardware optimization\n• Compatibility assessment to ensure seamless integration\n• Minimal downtime implementation strategies\n• Comprehensive testing and validation\n• Training for instructors and technicians\n• Ongoing technical support\n\nWith decades of experience upgrading simulators across the globe, we understand the challenges of maintaining training effectiveness during modernization. Our proven methodologies ensure your simulator fleet remains at the cutting edge of training technology.",
      features: [
        "Avionics modernization",
        "Graphics system upgrades",
        "Performance enhancement",
        "Compatibility assessment",
        "Minimal downtime implementation"
      ],
      image: "/products/upgrade-main.jpg",
      images: [
        "/products/upgrade-1.jpg",
        "/products/upgrade-2.jpg",
        "/products/upgrade-3.jpg",
        "/products/upgrade-4.jpg"
      ]
    },
    {
      id: 3,
      title: "Cockpit Procedure Trainers",
      description: "Advanced flight training simulators for civil and military aircraft cockpit procedures.",
      details: "Our Cockpit Procedure Trainers (CPT) are designed to provide comprehensive training for pilots and crew members.",
      fullDescription: "Our Cockpit Procedure Trainers (CPT) represent the state-of-the-art in aviation training technology. Designed with meticulous attention to detail, these simulators replicate realistic cockpit environments and procedures, enabling trainees to practice normal operations, emergency procedures, and system management in a safe and controlled environment.\n\nOur CPTs feature:\n• Authentic cockpit layout with all functional controls\n• Real-time system simulation that mirrors actual aircraft behavior\n• Comprehensive emergency procedure training modules\n• Multi-crew coordination capabilities for team training\n• Advanced instructor controls and performance tracking\n• Integration with modern avionics systems\n• Certified for both civil and military applications\n\nThese trainers are essential for developing pilot proficiency while minimizing training costs and operational risks. Our systems have been used by leading air forces and commercial airlines worldwide.",
      features: [
        "Full cockpit layout replication",
        "Real-time system simulation",
        "Comprehensive emergency procedure training",
        "Multi-crew coordination capabilities",
        "Advanced instructor controls"
      ],
      image: "/products/cpt-main.jpg",
      images: [
        "/products/cpt-1.jpg",
        "/products/cpt-2.jpg",
        "/products/cpt-3.jpg",
        "/products/cpt-4.jpg"
      ]
    },
    {
      id: 4,
      title: "Avionics Systems Integration",
      description: "Expert integration of advanced avionics systems for simulation platforms.",
      details: "Our avionics systems integration services ensure that your training platform incorporates the latest technology.",
      fullDescription: "Our avionics systems integration services ensure that your training platform incorporates the latest technology and procedures. We specialize in integrating modern glass cockpit systems, flight management systems, and emerging avionics technologies into your simulation environment.\n\nOur integration expertise covers:\n• Glass cockpit system integration (Boeing, Airbus, etc.)\n• Flight management systems (FMS) configuration\n• Navigation system integration (GPS, ILS, VOR)\n• Advanced autopilot system simulation\n• Weather radar and terrain awareness systems\n• Traffic collision avoidance systems (TCAS)\n• Systems testing and comprehensive validation\n• Custom integration solutions for specialized requirements\n\nEach integration is thoroughly tested to ensure accuracy and reliability. Our team works closely with manufacturers and regulatory bodies to ensure compliance with all certification requirements. We have successfully integrated avionics systems for hundreds of simulators worldwide.",
      features: [
        "Glass cockpit integration",
        "Flight management systems",
        "Navigation system integration",
        "Systems testing and validation",
        "Custom integration solutions"
      ],
      image: "/products/avionics-main.jpg",
      images: [
        "/products/avionics-1.jpg",
        "/products/avionics-2.jpg",
        "/products/avionics-3.jpg",
        "/products/avionics-4.jpg"
      ]
    },
    {
      id: 5,
      title: "GFRP Full Domes with Gantry",
      description: "Transportable Glass Fiber Reinforced Plastic full Domes with Gantry for Visual Display Environment",
      details: "Our Mobile Flight Training Units bring advanced training capabilities to remote locations.",
      fullDescription: "Our Glass Fiber Reinforced Plastic (GFRP) full Domes with Gantry are ideal setup for the Clients Out-of-the-Window Visual Displays enhancing training capabilities. Upto 11 Projectors can be fitted on the Gantry. The Domes and Gantry are transportable offering flexible deployment options for the users. Ideal for realistic and distributed training networks. Totally Indigenous Product with all raw materials 'Made in India'",
      features: [
        "Dome Consists of 8 segments (6 Side + 2 Top segments) with each segment weighing ~110kgs",
        "No Buckle and No Deform in the Contour of the Dome",
        "Offers 300° Horizontal FOV as seen from DEP",
        "GFRP Epoxy Skin Thickness of 5.0 to 5.2 mm",
        "Dome and Gantry are Transportable"
      ],
      image: "/products/dome1.jpg",
      images: [
        "/products/dome1.jpg",
        "/products/dome2.jpg",
        "/products/dome3.jpg",
        "/products/dome4.jpg",
        "/products/dome5.JPG",
        "/products/dome6.JPG",
      ]
    },
    {
      id: 6,
      title: "GFRP Screen Panel",
      description: "GFRP Screen Panels are ideal for projecting visuals for realistic pilot simulation training",
      details: "Every organization has unique training needs.",
      fullDescription: "GFRP Screen Panels are used for displaying skew-angle projection of the external visual situation image. The number of fiber glass panels can be fitted as per customers requirement to cover bespoke FOV. The Screen Panels can be used for customer required aircraft variant, unique operational scenarios, or specialized mission requirements.",
      features: [
        "Dimensions of Screen Panel: 14 Ft (L) X 4 Ft (W) with flange of 80 mm",
        "Weight of Screen Panel ~66 Kgs",
        "Number of Screen Panels can be attached horizontally as per customer FOV requirement",
        "Offers 40° Vertical FOV",
        "Screen Panels are transportable",
      ],
      image: "/products/GFRP SP1.jpg",
      images: [
        "/products/GFRP SP1.jpg",
        "/products/GFRP SP2.jpg",
        "/products/GFRP SP3.jpeg",
        "/products/GFRP SP4.jpeg",
        "/products/GFRP SP5.jpeg",
        "/products/GFRP SP6.jpeg",
        "/products/GFRP SP7.png",
         ]
    }
  ];

  const currentProductId = parseInt(productId || "1", 10);
  const currentProduct = products.find(p => p.id === currentProductId);
  const currentProductIndex = products.findIndex(p => p.id === currentProductId);

  const handlePreviousProduct = () => {
    if (currentProductIndex > 0) {
      navigate(`/products/${products[currentProductIndex - 1].id}`);
      setCurrentImageIndex(0);
    }
  };

  const handleNextProduct = () => {
    if (currentProductIndex < products.length - 1) {
      navigate(`/products/${products[currentProductIndex + 1].id}`);
      setCurrentImageIndex(0);
    }
  };

  const handlePreviousImage = () => {
    if (currentProduct) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? currentProduct.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (currentProduct) {
      setCurrentImageIndex((prev) =>
        prev === currentProduct.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  if (!currentProduct) {
    return (
      <div className="flex flex-col w-full items-center justify-center h-screen bg-[#22282a]">
        <h1 className="text-[#d5e1e7] text-2xl">Product not found</h1>
      </div>
    );
  }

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
        {/* Product Title */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-12 md:py-16">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-4xl md:text-5xl lg:text-6xl tracking-[-2.63px] leading-tight mb-4">
            {currentProduct.title}
          </h1>
          <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl leading-relaxed">
            {currentProduct.description}
          </p>
        </section>

        {/* Image Gallery */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-8">
          <Card className="w-full bg-[#394247] border-[#5f6f77] rounded-[16px] overflow-hidden">
            <CardContent className="p-0 flex flex-col">
              {/* Main Image */}
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] bg-[#22282a] flex items-center justify-center">
                <img
                  src={currentProduct.images[currentImageIndex]}
                  alt={`${currentProduct.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    console.error('Failed to load image:', currentProduct.images[currentImageIndex]);
                  }}
                />

                {/* Image Navigation */}
                {currentProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePreviousImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#52b788] hover:bg-[#45a278] p-2 rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6 text-[#22282a]" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#52b788] hover:bg-[#45a278] p-2 rounded-full transition-colors"
                    >
                      <ChevronRight className="w-6 h-6 text-[#22282a]" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#22282a]/80 px-4 py-2 rounded-lg">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm">
                    {currentImageIndex + 1} / {currentProduct.images.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail Images */}
              {currentProduct.images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {currentProduct.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
                        currentImageIndex === index
                          ? "border-2 border-[#52b788] opacity-100"
                          : "border-2 border-[#5f6f77] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${currentProduct.title} thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Full Description */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Description */}
            <div className="lg:col-span-2">
              <Card className="w-full bg-[#394247] border-[#5f6f77] rounded-[16px]">
                <CardContent className="p-6 md:p-8">
                  <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-2xl md:text-3xl mb-6">
                    Product Overview
                  </h2>
                  <div className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-base md:text-lg leading-relaxed whitespace-pre-line">
                    {currentProduct.fullDescription}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Features Sidebar */}
            <div>
              <Card className="w-full bg-[#394247] border-[#5f6f77] rounded-[16px]">
                <CardContent className="p-6 md:p-8">
                  <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-xl mb-6">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {currentProduct.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 [font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-sm md:text-base"
                      >
                        <ChevronRight className="w-5 h-5 text-[#52b788] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Navigation Buttons */}
        <section className="w-full px-4 md:px-8 lg:px-[328.32px] py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Previous Button */}
            <button
              onClick={handlePreviousProduct}
              disabled={currentProductIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                currentProductIndex === 0
                  ? "bg-[#5f6f77] text-[#b1ceb5] cursor-not-allowed opacity-50"
                  : "bg-[#52b788] hover:bg-[#45a278] text-[#22282a] font-semibold"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="[font-family:'Inter',Helvetica]">Previous Product</span>
            </button>

            {/* Back to Products */}
            <Link
              to="/products"
              className="px-8 py-3 bg-[#52b788] hover:bg-[#45a278] rounded-lg transition-all"
            >
              <span className="[font-family:'Inter',Helvetica] font-semibold text-[#22282a]">
                Back to Products
              </span>
            </Link>

            {/* Next Button */}
            <button
              onClick={handleNextProduct}
              disabled={currentProductIndex === products.length - 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                currentProductIndex === products.length - 1
                  ? "bg-[#5f6f77] text-[#b1ceb5] cursor-not-allowed opacity-50"
                  : "bg-[#52b788] hover:bg-[#45a278] text-[#22282a] font-semibold"
              }`}
            >
              <span className="[font-family:'Inter',Helvetica]">Next Product</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Product Counter */}
          <div className="flex justify-center mt-6">
            <span className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg">
              Product {currentProductIndex + 1} of {products.length}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductDetail;