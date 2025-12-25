// sections/Hero.tsx
'use client';

import Button from "@/components/Button";
import Pointer from "@/components/Pointer";
import { useDeviceDetection } from "@/components/device/useDeviceDetection";

export default function Hero() {
  const deviceType = useDeviceDetection();
  
  return (
    <section className="py-20 md:py-32 overflow-x-clip relative">
      <div className="container max-w-7xl mx-auto px-4 relative">
        {/* Background effects */}
        <div className="absolute left-0 right-0 top-0 bottom-0 overflow-hidden opacity-20">
          <div className="absolute -left-40 top-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute -right-40 top-40 w-80 h-80 rounded-full bg-secondary/20 blur-3xl"></div>
        </div>
        
        {/* Pointer elements - only show on desktop/laptop */}
        {(deviceType === 'laptop' || deviceType === 'desktop') && (
          <>
            <div className="absolute left-40 top-40 hidden lg:block">
              <Pointer name="Tommy" />
            </div>
            <div className="absolute right-60 top-20 hidden lg:block">
              <Pointer name="Bryan" color="red" />
            </div>
            <div className="absolute left-1/4 bottom-40 hidden lg:block">
              <Pointer name="Sarah" />
            </div>
            <div className="absolute right-1/3 bottom-20 hidden lg:block">
              <Pointer name="Alex" color="red" />
            </div>
          </>
        )}
        
        <div className="relative z-10">
          {/* Badge */}
          <div className="flex justify-center">
            <div className="inline-flex py-2 px-4 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-text-primary font-semibold backdrop-blur-sm">
              Member 601+ Programming Communities 
            </div>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center mt-6 leading-tight">
            Programming <span className="text-primary">Communities</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-center text-lg md:text-xl text-text-secondary mt-6 md:mt-8 max-w-3xl mx-auto">
            Everyone Don&apos;t Miss Opportunity. First Learn Then Earn.
            Web Designing, English Speaking Course, Web, TypeScript, Next.js.
          </p>
          
          {/* CTA Form */}
          <form className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button
              type="submit"
              variant="primary"
              className="whitespace-nowrap py-4 px-8 rounded-full text-lg font-semibold"
            >
              Join Free Community
            </Button>
          </form>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">601+</div>
              <div className="text-text-secondary mt-1">Active Communities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
              <div className="text-text-secondary mt-1">Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
              <div className="text-text-secondary mt-1">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
              <div className="text-text-secondary mt-1">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}