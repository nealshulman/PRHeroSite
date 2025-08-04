"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Clock, ShieldCheck, Play, Check, ChevronRight, Eye } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { PeterShankmanTestimonial } from '@/components/testimonials/PeterShankmanTestimonial';

const integrationServices = [
{
  name: "Gmail",
  logo: "https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_1x_r2.png",
  color: "#4285F4"
},
{
  name: "Outlook",
  logo: "https://store-images.s-microsoft.com/image/apps.30616.14374512070697751.fcbc53c2-4843-4c59-aa6a-206ec85835b5.915cc067-8e3d-468b-bc6b-37c7c8d35d93",
  color: "#0078D4"
},
{
  name: "Apple Mail",
  logo: "https://developer.apple.com/assets/elements/icons/mail/mail-128x128_2x.png",
  color: "#007AFF"
},
{
  name: "Cision",
  logo: "https://yt3.googleusercontent.com/apvpnpoiKCP_aZAdewoMn_HVjTuB_oHMF42mps1H2kKh_oONx5nfRlGr7RGsNmdmErRo05dN=s900-c-k-c0x00ffffff-no-rj",
  color: "#3C82F4"
},
{
  name: "Meltwater",
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO0D86BUqvdUgh5MwPVwdU7FTUkzVBUz873g&s",
  color: "#FF6600"
},
{
  name: "Prowly",
  logo: "https://i.pinimg.com/474x/5b/fd/fc/5bfdfcfc1a8690d5a2c3a57aa19b01ed.jpg",
  color: "#EB2961"
}];


const trustIndicators = [
{
  icon: Sparkles,
  text: "30 days risk free"
},
{
  icon: Clock,
  text: "Takes 5 minutes"
},
{
  icon: ShieldCheck,
  text: "Get personalized onboarding"
}];


interface IntegrationBadgeProps {
  isFlipping: boolean;
  currentService?: {
    name: string;
    logo: string;
    color: string;
  };
  nextService?: {
    name: string;
    logo: string;
    color: string;
  };
}

const FlippingIntegrationBadge: React.FC<IntegrationBadgeProps> = ({
  isFlipping,
  currentService,
  nextService
}) => {
  const serviceToShow = isFlipping ? nextService : currentService;

  if (!serviceToShow) return null;

  return (
    <div
      className="inline-flex items-center rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-primary-black shadow-sm backdrop-blur-sm"
      style={{ perspective: '1000px' }}>

      <span className="text-gray-700">Links seamlessly with </span>
      
      {/* Flipping container for just the icon and service name */}
      <div
        className="relative inline-block ml-2 h-6 w-auto"
        style={{ transformStyle: 'preserve-3d' }}>

        <div
          className={`flex items-center gap-1 transition-transform duration-500 ${
          isFlipping ? 'animate-flip-down' : ''}`
          }
          style={{
            transformStyle: 'preserve-3d',
            ...(isFlipping && {
              animation: 'flipDown 0.5s ease-in-out forwards'
            })
          }}>

          <Image
            src={serviceToShow.logo}
            alt={`${serviceToShow.name} Icon`}
            width={24}
            height={18}
            className="inline-block"
            unoptimized />

          <span className="font-semibold text-primary-black">{serviceToShow.name}</span>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes flipDown {
          0% {
            transform: rotateX(0deg);
            opacity: 1;
          }
          50% {
            transform: rotateX(90deg);
            opacity: 0.3;
          }
          100% {
            transform: rotateX(0deg);
            opacity: 1;
          }
        }
        .animate-flip-down {
          animation: flipDown 0.5s ease-in-out forwards;
        }
      `}</style>
    </div>);

};

// Alternative simpler approach with CSS transforms
const EnhancedFlippingIntegrationBadge: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const cycleToNextService = () => {
    setIsFlipping(true);
    
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % integrationServices.length);
      setIsFlipping(false);
    }, 250);
  };

  useEffect(() => {
    const intervalId = setInterval(cycleToNextService, 4000);
    return () => clearInterval(intervalId);
  }, []);

  const currentService = integrationServices[currentIndex];

  return (
    <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm px-4 py-2 text-sm font-medium text-primary-black shadow-sm">
      <span className="text-gray-700 whitespace-nowrap">Links seamlessly with </span>
      
      <div className="relative inline-block ml-2 h-6 min-w-[80px]">
        <div
          className={`flex items-center gap-1 transition-all duration-500 ${
            isFlipping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
          style={{ transformOrigin: 'center' }}
        >
          <Image
            src={currentService.logo}
            alt={`${currentService.name} icon`}
            width={18}
            height={14}
            className="inline-block rounded-sm"
            unoptimized
            priority
          />
          <span className="font-semibold text-sm whitespace-nowrap">
            {currentService.name}
          </span>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const [showWithProduct, setShowWithProduct] = useState(true);

  return (
    <section className="w-full overflow-hidden bg-gradient-to-br from-[#FFF4E6] via-[#F8E6F0] to-[#E6D7FF] py-20 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center !items-start">
          {/* Left Column - Text Content */}
          <div className="order-2 lg:order-1 flex flex-col items-start text-left">
            {/* Static Integration Badge with Icon/Name Flip */}
            <div className="mb-6">
              <EnhancedFlippingIntegrationBadge />
            </div>

            {/* Primary Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-primary-black lg:leading-[1.1]">
              Do PR in 10X less time
              <br />
              <span className="text-purple-600">with PR Hero</span>
            </h1>

            {/* Star Rating & Social Proof */}
            <div className="mt-4 flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-lg font-semibold text-primary-black">
                3,000+ PR Agencies & Brands
              </span>
            </div>

            {/* Supporting Subheadline */}
            <p className="mt-6 text-lg text-gray-medium leading-relaxed !whitespace-pre-line !whitespace-pre-line">Make media lists. Pitch more journalists, podcasts, and newsletters than any other PR software¹. Get higher reply rates than Muck Rack or Cision, guaranteed.
              <span className="text-sm text-gray-500 block mt-2 !opacity-55">
                ¹ PR Hero has bounce-free contact info for over 250,000 active journalists, 3.5 million podcasts, and 350,000 Substacks.
              </span>
            </p>

            {/* Call-to-Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="h-auto cursor-pointer bg-primary-black px-6 py-3 text-base text-primary-white hover:bg-primary-black/90">

                Try 1 Month Risk Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-auto cursor-pointer border border-black/10 bg-white/50 px-6 py-3 text-base text-primary-black hover:bg-white/70 hover:text-primary-black">

                <Play className="mr-2 h-4 w-4" />
                Watch a Demo
              </Button>
            </div>

            {/* Reassurance Indicators */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-medium">
              {trustIndicators.map((item, index) =>
              <div key={index} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-purple-600" />
                  <span>{item.text}</span>
                </div>
              )}
            </div>

            {/* Peter Shankman Testimonial */}
            <div className="w-full mt-12">
              <PeterShankmanTestimonial />
            </div>
          </div>

          {/* Right Column - Visual Component */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Toggle */}
              <div className="mb-4 flex items-center justify-center">
                <div className="relative rounded-full bg-white/80 p-1 shadow-sm">
                  <button
                    onClick={() => setShowWithProduct(false)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    !showWithProduct ?
                    "bg-white shadow-sm text-primary-black" :
                    "text-gray-medium"}`
                    }>

                    Without</button>
                  <button
                    onClick={() => setShowWithProduct(true)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    showWithProduct ?
                    "bg-white shadow-sm text-primary-black" :
                    "text-gray-medium"}`
                    }>

                    With PR Hero</button>
                </div>
              </div>

              {/* Mock Email Container */}
              <div className="relative rounded-2xl bg-gradient-to-br from-white/60 to-white/40 p-6 lg:p-8 shadow-xl backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="text-sm font-medium text-gray-medium mb-2">
                    Draft email to TechCrunch reporter
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-lg bg-white/80 p-4">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs font-medium text-gray-medium">
                          To: sarah.chen@techcrunch.com
                        </span>
                        {!showWithProduct &&
                        <span className="text-xs text-red-500 animate-pulse">
                            Writing manually...
                          </span>
                        }
                        {showWithProduct &&
                        <span className="text-xs text-green-600 flex items-center gap-1">
                            <Check className="h-3 w-3" />
                            Ready to send
                          </span>
                        }
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="font-medium text-primary-black">
                          Subject: Exclusive: AI startup raises $15M to revolutionize B2B sales
                        </div>
                        <div className="text-gray-medium leading-relaxed">
                          Hi Sarah,
                        </div>
                        {showWithProduct ?
                        <div className="text-gray-medium leading-relaxed">
                            I hope this finds you well. I'm reaching out because we've just raised a $15M Series A to expand our AI-powered B2B sales platform that analyzes prospect emails in real-time and suggests personalized follow-ups. Our 200+ customers including Notion and Figma have seen 3x faster deal cycles and 40% higher conversion rates. Our founder, previously VP Sales at Gong, is available for an exclusive interview. Would love to share the news exclusively with TechCrunch readers.
                          </div> :

                        <div className="text-gray-400 leading-relaxed">
                            [Writing draft...] I wanted to reach out regarding an interesting story. Our startup has some news that might be relevant to your coverage. We recently closed funding and have seen significant growth in the AI space. Would you be interested in learning more?
                          </div>
                        }
                      </div>
                    </div>
                    
                    {/* Stats comparison */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-black">
                          {!showWithProduct ? "45 mins" : "3 mins"}
                        </div>
                        <div className="text-gray-medium">Draft time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-black">
                          {!showWithProduct ? "12%" : "67%"}
                        </div>
                        <div className="text-gray-medium">Response rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default Hero;