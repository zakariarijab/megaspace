import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, Phone, CheckCircle, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-slate-900 border-t border-blue-500/20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-400/30">
                <img 
                  src="/MS Logo 2.png" 
                  alt="MegaSpace Logo" 
                  className="w-full h-full object-contain"
                  style={{
                    filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))'
                  }}
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                MegaSpace
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Reach for the Stars with full-service digital marketing solutions designed to transform your business and maximize growth.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.tiktok.com/@megaspaceagency?_t=ZS-8y5aNjqWSgO&_r=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Follow us on TikTok"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/people/MegaSpace/61578350942636/?mibextid=wwXIfr&rdid=vYPMYI4e1gfku9tZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Emtc8vYmK%2F%3Fmibextid%3DwwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://www.instagram.com/megaspaceagency?igsh=YWhxYTQ4bGFzZGQ1&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://www.linkedin.com/in/megaspace" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Follow us on LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Home</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">About Us</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Services</Link></li>
              <li><Link to="/case-studies" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Case Studies</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">FAQ</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services#seo" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">SEO & Strategy</Link></li>
              <li><Link to="/services#web-development" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Web Development</Link></li>
              <li><Link to="/services#paid-ads" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Paid Advertising</Link></li>
              <li><Link to="/services#social-media" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">Social Media</Link></li>
              <li><Link to="/services#ndis-marketing" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">NDIS Marketing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:Team@megaspace.com.au" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">
                  Team@megaspace.com.au
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:0411745953" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">
                  0411 745 953
                </a>
              </div>
              
              <div className="pt-4 space-y-2">
                <div className="flex items-center space-x-2 text-slate-400 text-sm">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span>Google Partner Agency</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>NDIS Marketing Specialists</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © 2025 MegaSpace. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-slate-400 hover:text-blue-400 transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;