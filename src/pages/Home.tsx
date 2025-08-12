import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Rocket, Palette, Users, Star, ArrowRight, CheckCircle, TrendingUp, Target, Zap, Shield, Award } from 'lucide-react';

interface HomeProps {
  onOpenContactModal: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenContactModal }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "SEO & Digital Strategy",
      description: "Boost your online visibility and drive organic traffic with data-driven SEO strategies tailored to your industry."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Web Development & Design",
      description: "Custom websites that convert visitors into customers with modern design and seamless user experience."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Paid Advertising (PPC)",
      description: "Maximize your ad spend with targeted Google Ads and social media campaigns that deliver measurable results."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Media Marketing",
      description: "Build brand awareness and engage your audience across all major social media platforms."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Email Marketing",
      description: "Nurture leads and retain customers with automated email campaigns that drive conversions."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Content Creation & Branding",
      description: "Create compelling content and brand identity that resonates with your target audience."
    }
  ];

  const stats = [
    { number: "250%", label: "Average ROI Increase" },
    { number: "120+", label: "Successful Campaigns" },
    { number: "92%", label: "Client Retention Rate" },
    { number: "24/7", label: "Support Available" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      title: "Operations Manager",
      company: "TechFlow Solutions",
      location: "Melbourne, VIC",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "MegaSpace transformed our online presence completely. Our lead generation increased by 300% in just 3 months!",
      rating: 5
    },
    {
      name: "Michael Chen",
      title: "Founder & CEO",
      company: "Digital Innovations",
      location: "Sydney, NSW",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "The results we've seen from their campaigns are incredible. Best investment we've made for our business growth.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      title: "Marketing Director",
      company: "GreenTech Industries",
      location: "Brisbane, QLD",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "Professional, results-driven, and they understand our industry. They truly care about our business success.",
      rating: 5
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className={`relative z-10 text-center max-w-5xl mx-auto transition-all duration-2000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Enhanced Logo */}
          <div className="mb-12 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/40 to-cyan-400/40 rounded-full blur-2xl opacity-50 animate-pulse scale-105" style={{ animationDelay: '1s' }}></div>
              
              <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden backdrop-blur-sm border border-blue-400/30 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/20 rounded-full"></div>
                <img 
                  src="/MS Logo 2.png" 
                  alt="MegaSpace Logo" 
                  className="w-full h-full object-contain relative z-10 transition-all duration-700 group-hover:scale-105"
                  style={{
                    filter: `
                      drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))
                      drop-shadow(0 0 40px rgba(6, 182, 212, 0.6))
                      drop-shadow(0 0 60px rgba(59, 130, 246, 0.4))
                      contrast(1.1)
                      brightness(1.05)
                      saturate(1.2)
                    `
                  }}
                />
                <div className="absolute inset-2 border border-gradient-to-r from-blue-400/50 to-cyan-300/50 rounded-full animate-spin-slow opacity-60"></div>
                <div className="absolute top-4 right-8 w-2 h-2 bg-cyan-300 rounded-full animate-ping opacity-75"></div>
                <div className="absolute bottom-8 left-6 w-1 h-1 bg-blue-400 rounded-full animate-ping opacity-60" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute top-12 left-12 w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-50" style={{ animationDelay: '1.5s' }}></div>
              </div>
              
              <div className="absolute inset-0 animate-spin-slow">
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full transform -translate-x-1/2 opacity-70"></div>
              </div>
              <div className="absolute inset-0 animate-reverse-spin-slow">
                <div className="absolute bottom-0 right-1/4 w-1 h-1 bg-gradient-to-r from-cyan-300 to-blue-400 rounded-full opacity-60"></div>
              </div>
            </div>
          </div>

          {/* Headlines */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent leading-relaxed tracking-tight pb-4">
            Reach for the Stars
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-6 max-w-4xl mx-auto leading-relaxed font-light">
            Full-service digital marketing solutions that deliver real ROI. Transform your business with proven strategies that drive growth and maximize your online presence.
          </p>

          <p className="text-lg text-blue-300 mb-12 font-medium">
            MegaSpace — Where Digital Dreams Become Reality
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOpenContactModal}
              className="group relative px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book Free Strategy Call</span>
                <ArrowRight className="w-5 h-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
            
            <Link
              to="/services"
              className="px-8 py-4 text-lg font-semibold text-blue-400 border-2 border-blue-400/50 rounded-full hover:bg-blue-400/10 transition-all duration-300 hover:scale-105"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="flex justify-center">
            <button onClick={() => scrollToSection('stats')} className="relative">
              <ChevronDown className="w-8 h-8 text-blue-400" />
              <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-lg animate-pulse"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Why Businesses Choose MegaSpace?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                We're not just another digital marketing agency. We're your strategic partners in growth, committed to delivering measurable results that transform your business.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Data-driven strategies with proven ROI results</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Full-service digital marketing solutions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Dedicated account management and support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Transparent reporting and performance tracking</span>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl backdrop-blur-sm border border-blue-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Rocket className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-blue-300 font-semibold text-lg">Launching Dreams Into Reality</p>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive digital marketing solutions designed to accelerate your growth and maximize ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative p-8 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center mb-6 text-white">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-blue-300">{service.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={onOpenContactModal}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
            >
              <span>Get Custom Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              What Our Clients Say About Us
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Real feedback from businesses who've transformed their growth with MegaSpace
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="relative p-8 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20">
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-400/30 mr-4"
                  />
                  <div>
                    <div className="font-semibold text-blue-300">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.title}</div>
                    <div className="text-slate-500 text-xs">{testimonial.location}</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="text-slate-400 text-sm font-medium">{testimonial.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Join hundreds of businesses that have transformed their growth with MegaSpace. 
            Book your free consultation today and discover how we can accelerate your success.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOpenContactModal}
              className="group relative px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book Free Strategy Call</span>
                <ArrowRight className="w-5 h-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
            
            <Link
              to="/case-studies"
              className="px-8 py-4 text-lg font-semibold text-blue-400 border-2 border-blue-400/50 rounded-full hover:bg-blue-400/10 transition-all duration-300 hover:scale-105"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;