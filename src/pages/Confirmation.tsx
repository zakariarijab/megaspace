import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, ArrowRight, Phone, Mail } from 'lucide-react';

const Confirmation = () => {
  // This URL will be easily replaceable with your actual scheduling platform
  const schedulingUrl = "https://calendly.com/your-scheduling-link"; // Replace with actual Calendly or scheduling URL

  return (
    <div className="pt-20 min-h-screen bg-slate-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="space-nebula"></div>
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon with Animation */}
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center mb-8 mx-auto animate-pulse">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>

          {/* Primary Message */}
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
            Thanks for submitting your details — one of our team members will be in touch shortly.
          </h1>

          {/* Secondary Message */}
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            Want to book a time for your discovery call now? Click below to choose a time that suits you.
          </p>

          {/* Primary CTA Button */}
          <div className="mb-12">
            <a
              href={schedulingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center space-x-3 px-10 py-5 text-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
            >
              <Calendar className="w-6 h-6" />
              <span>Book a Call Now</span>
              <ArrowRight className="w-5 h-5" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Alternative Contact Options */}
          <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 p-8 mb-12">
            <h2 className="text-2xl font-bold text-blue-300 mb-6">Or Contact Us Directly</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="tel:0411745953"
                className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-xl hover:bg-blue-500/20 transition-all duration-300 hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-blue-300">Call Us</div>
                  <div className="text-slate-300">0411 745 953</div>
                </div>
              </a>
              
              <a
                href="mailto:Team@megaspace.com.au"
                className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-xl hover:bg-blue-500/20 transition-all duration-300 hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-blue-300">Email Us</div>
                  <div className="text-slate-300">Team@megaspace.com.au</div>
                </div>
              </a>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl backdrop-blur-sm border border-cyan-500/30 p-6">
            <h3 className="text-lg font-semibold text-cyan-300 mb-4">What Happens Next?</h3>
            <div className="space-y-3 text-slate-300 text-sm">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center text-slate-900 text-xs font-bold">1</div>
                <span>We'll review your submission and prepare a customized strategy</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center text-slate-900 text-xs font-bold">2</div>
                <span>Our team will contact you within 24 hours to schedule your call</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center text-slate-900 text-xs font-bold">3</div>
                <span>We'll discuss your goals and create a growth plan for your business</span>
              </div>
            </div>
          </div>

          {/* Back to Home Link */}
          <div className="mt-12">
            <Link
              to="/"
              className="text-blue-400 hover:text-blue-300 underline transition-colors duration-200"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;