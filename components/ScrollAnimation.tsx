"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollAnimationProps {
  children: React.ReactNode;
  animation?: "fade-in" | "slide-left" | "slide-right" | "scale";
  delay?: number;
  className?: string;
}

const ScrollAnimation = ({
  children,
  animation = "fade-in",
  delay = 0,
  className = "",
}: ScrollAnimationProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  const animationClasses = {
    "fade-in": "fade-in-on-scroll",
    "slide-left": "slide-in-left-on-scroll",
    "slide-right": "slide-in-right-on-scroll",
    "scale": "fade-in-on-scroll",
  };

  return (
    <div
      ref={ref}
      className={`${animationClasses[animation]} ${isVisible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;

