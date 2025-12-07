import { ChevronDownIcon, MenuIcon, XIcon, MapPin, Mail, Phone } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";

export const Contact = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: ""
  });

  // Navigation items
  const navItems = [
    { label: "HOME", hasDropdown: false, path: "/" },
    { label: "ABOUT", hasDropdown: false, path: "/about" },
    { label: "CONTACT", hasDropdown: false, path: "/contact" },
    { label: "PRODUCTS", hasDropdown: false, path: "/products" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add your form submission logic here
  };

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
        <section className="relative w-full min-h-[50vh] flex items-center justify-center">
          <div className="absolute inset-0 bg-[url(/image.png)] bg-cover bg-center opacity-30" />
          
          <div className="flex flex-col items-center gap-6 md:gap-9 pt-16 md:pt-24 relative w-full px-4 md:px-8">
            <div className="flex items-start gap-[5.5px]">
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
                (
              </span>
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-xs md:text-sm lg:text-[14.9px] tracking-[-0.52px] leading-[17.5px] text-center">
                GET IN TOUCH
              </span>
              <span className="[font-family:'Martian_Mono',Helvetica] font-normal text-[#5f6f77] text-sm md:text-base lg:text-[17.5px] tracking-[-0.52px] leading-[17.5px] opacity-60">
                )
              </span>
            </div>

            <div className="flex flex-col max-w-[1212.74px] items-center gap-4 md:gap-[15.31px]">
              <div className="w-full">
                <h1 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-5xl lg:text-[83.2px] text-center tracking-[-2.63px] leading-tight lg:leading-[96.3px] max-w-[1098px] mx-auto">
                  Contact Us
                </h1>
              </div>

              <div className="w-full">
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl lg:text-[25.2px] text-center tracking-[0] leading-relaxed lg:leading-[41px] pb-[5.47px]">
                  Reach Us With the Contact Information Below, or Message Us Using the Form                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information and Form Section */}
        <section className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-[328.32px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Information */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-4xl lg:text-[48px] tracking-[-2.63px] leading-tight lg:leading-[56px] mb-8">
                  Get in Touch
                </h2>
              </div>

              <Card className="bg-[#394247] rounded-[24px] border-0">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col gap-6">
                    {/* Company Name */}
                    <div>
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#52b788] text-xl md:text-2xl mb-2">
                        ATX Systems Pvt. Ltd.
                      </h3>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-[#52b788] flex-shrink-0 mt-1" />
                      <div>
                        <p className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg leading-relaxed">
                          No.160/2, Aakarsh Arcade, <br />Ground Floor, 80 Feet Road,<br />
                          Mahadevapura, Bengaluru,<br />
                          Karnataka - 560048<br />
                          India
                        </p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4">
                      <Mail className="w-6 h-6 text-[#52b788] flex-shrink-0" />
                      <a 
                        href="mailto:info@aerotronix.in"
                        className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg hover:text-[#52b788] transition-colors"
                      >
                        info@aerotronix.in
                      </a>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-4">
                      <Phone className="w-6 h-6 text-[#52b788] flex-shrink-0" />
                      <a 
                        href="tel:080-49939978"
                        className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg hover:text-[#52b788] transition-colors"
                      >
                        080-49939978
                      </a>
                      
                    </div>
                    <div className="flex items-center gap-4">
                      <Phone className="w-6 h-6 text-[#52b788] flex-shrink-0" />

                     <a 
                        href="tel:+91-6363872800"
                        className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-lg hover:text-[#52b788] transition-colors"
                      >
                        +91-6363872800
                      </a>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-4xl lg:text-[48px] tracking-[-2.63px] leading-tight lg:leading-[56px] mb-8">
                  Send a Message
                </h2>
              </div>

              <Card className="bg-[#394247] rounded-[24px] border-0">
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Name Field */}
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Inter',Helvetica] font-medium text-[#d5e1e7] text-lg">
                        Name <span className="text-[#52b788]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full p-4 bg-[#22282a] border border-[#5f6f77] rounded-[12px] text-[#d5e1e7] placeholder-[#5f6f77] focus:border-[#52b788] focus:outline-none transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Inter',Helvetica] font-medium text-[#d5e1e7] text-lg">
                        Email <span className="text-[#52b788]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full p-4 bg-[#22282a] border border-[#5f6f77] rounded-[12px] text-[#d5e1e7] placeholder-[#5f6f77] focus:border-[#52b788] focus:outline-none transition-colors"
                        placeholder="Enter your email address"
                      />
                    </div>

                    {/* Website Field */}
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Inter',Helvetica] font-medium text-[#d5e1e7] text-lg">
                        Website
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        className="w-full p-4 bg-[#22282a] border border-[#5f6f77] rounded-[12px] text-[#d5e1e7] placeholder-[#5f6f77] focus:border-[#52b788] focus:outline-none transition-colors"
                        placeholder="Enter your website URL (optional)"
                      />
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Inter',Helvetica] font-medium text-[#d5e1e7] text-lg">
                        Message <span className="text-[#52b788]">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full p-4 bg-[#22282a] border border-[#5f6f77] rounded-[12px] text-[#d5e1e7] placeholder-[#5f6f77] focus:border-[#52b788] focus:outline-none transition-colors resize-vertical"
                        placeholder="Enter your message here..."
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-[#52b788] hover:bg-[#45a076] text-[#22282a] font-bold text-lg py-4 rounded-[12px] transition-colors"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full py-16 px-4 md:px-8 lg:px-[328.32px]">
          <div className="flex flex-col gap-8">
            <div className="text-center">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#d5e1e7] text-3xl md:text-4xl lg:text-[48px] tracking-[-2.63px] leading-tight lg:leading-[56px] mb-4">
                Our Location
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-lg md:text-xl leading-relaxed">
                ATX Systems Pvt. Ltd. - Bengaluru
              </p>
            </div>

            <Card className="bg-[#394247] rounded-[24px] border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className="w-full h-[400px] md:h-[500px] lg:h-[600px]">
                <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4234089867246!2d77.68313727507636!3d12.987743787346159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae116e7cffffff%3A0xdd72d6737fe1e609!2sAkarsh%20Arcade!5e0!3m2!1sen!2sin!4v1732889234567!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Akarsh Arcade - 160/2, 80 Ft Road, Ranganatha Layout, Mahadevapura, Bengaluru"
                    />
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#b1ceb5] text-base md:text-lg leading-relaxed">
                Akarsh Arcade - 160/2, 80 Ft Road, Ranganatha Layout, Mahadevapura, Bengaluru
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};