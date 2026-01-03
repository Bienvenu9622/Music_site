import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

const CTAButton = ({
  href,
  children,
  variant = "primary",
  className = "",
}: CTAButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center px-6 py-3 font-semibold rounded-lg transition-all duration-200";

  const variantClasses = {
    primary:
      "bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg",
    secondary:
      "bg-secondary text-white hover:bg-secondary-dark shadow-md hover:shadow-lg",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  const inlineStyles = {
    primary: { backgroundColor: '#E88737' },
    secondary: { backgroundColor: '#000000' },
    outline: { borderColor: '#E88737', color: '#E88737' },
  };

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={variant === 'primary' ? inlineStyles.primary : variant === 'outline' ? inlineStyles.outline : inlineStyles.secondary}
    >
      {children}
    </Link>
  );
};

export default CTAButton;

