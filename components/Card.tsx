import { ReactNode } from "react";
import Link from "next/link";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}

const Card = ({ children, className = "", href, onClick }: CardProps) => {
  const baseClasses =
    "bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100";

  const content = (
    <div className={`${baseClasses} ${className}`} onClick={onClick}>
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
};

export default Card;

