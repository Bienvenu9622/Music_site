"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: "light" | "dark";
}

const Logo = ({ className = "", showText = true, variant = "light" }: LogoProps) => {
  const [logoError, setLogoError] = useState(false);
  const isDark = variant === "dark";

  return (
    <Link href="/" className={`flex items-center ${className}`}>
      {/* Logo Image - Try PNG first, fallback to SVG */}
      <div className="relative w-10 h-10 mr-3 flex-shrink-0">
        {!logoError ? (
          <Image
            src="/logo.png"
            alt="Jabuka Investments Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
            onError={() => setLogoError(true)}
          />
        ) : (
          <Image
            src="/logo.svg"
            alt="Jabuka Investments Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />
        )}
      </div>
      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <span 
            className={`text-xl font-bold leading-tight ${isDark ? "text-white" : "text-primary"}`}
            style={!isDark ? { color: '#E88737' } : {}}
          >
            Jabuka
          </span>
          <span 
            className={`text-sm font-light leading-tight ${isDark ? "text-gray-300" : "text-gray-700"}`}
            style={!isDark ? { color: '#374151' } : {}}
          >
            Investments
          </span>
        </div>
      )}
    </Link>
  );
};

export default Logo;

