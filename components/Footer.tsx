"use client";

import Link from "next/link";
import { Linkedin, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden" style={{ borderTop: '4px solid #E88737' }}>
      {/* Background decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-5" style={{ 
        background: 'radial-gradient(circle, #E88737 0%, transparent 70%)',
        transform: 'translate(30%, -30%)'
      }}></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Logo showText={true} variant="dark" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Investir dans le missing middle au Burundi et en Afrique de l'Est.
              Nous accompagnons les PME et entrepreneurs prometteurs pour les
              aider à passer de l'informel au formel et à accéder au capital.
            </p>
            <div>
              <p className="text-sm text-gray-500 mb-4 font-medium">Suivez-nous</p>
              <div className="grid grid-cols-4 gap-3 max-w-xs">
                <a
                  href="https://www.instagram.com/jabukainvestments"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center group"
                  aria-label="Instagram"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.backgroundColor = 'rgba(232, 135, 55, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.backgroundColor = '#1F2937';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://www.facebook.com/jabukainvestments"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center group"
                  aria-label="Facebook"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.backgroundColor = 'rgba(232, 135, 55, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.backgroundColor = '#1F2937';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://bi.linkedin.com/company/jabuka-investments"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center group"
                  aria-label="LinkedIn"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.backgroundColor = 'rgba(232, 135, 55, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.backgroundColor = '#1F2937';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://x.com/jabukainvestments"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center group"
                  aria-label="X (Twitter)"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.backgroundColor = 'rgba(232, 135, 55, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.backgroundColor = '#1F2937';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg" style={{ color: '#FFFFFF' }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/projects" 
                  className="transition-all duration-200 inline-block"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  → Projets
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="transition-all duration-200 inline-block"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  → À propos
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className="transition-all duration-200 inline-block"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  → Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="transition-all duration-200 inline-block"
                  style={{ color: '#9CA3AF' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E88737';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  → Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-6 text-lg" style={{ color: '#FFFFFF' }}>
              Contactez-nous
            </h4>
            <div className="space-y-4">
              <div className="flex items-start group">
                <div className="p-2 rounded-lg bg-gray-800 mr-3 group-hover:bg-gray-700 transition-colors">
                  <MapPin size={18} style={{ color: '#E88737' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Adresse</p>
                  <p className="text-gray-300">Bujumbura, Burundi</p>
                </div>
              </div>
              <div className="flex items-start group">
                <div className="p-2 rounded-lg bg-gray-800 mr-3 group-hover:bg-gray-700 transition-colors">
                  <Mail size={18} style={{ color: '#E88737' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Email</p>
                  <a
                    href="mailto:contact@jabukainvestments.com"
                    className="transition-colors block"
                    style={{ color: '#9CA3AF' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#E88737';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9CA3AF';
                    }}
                  >
                    contact@jabukainvestments.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t pt-8" style={{ borderTopColor: '#374151' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Jabuka Investments. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Fait avec</span>
              <span style={{ color: '#E88737' }}>❤</span>
              <span>au Burundi</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

