import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Code, 
  Target, 
  Users, 
  Mail, 
  Video, 
  Palette, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle,
  Star,
  Zap,
  Shield
} from 'lucide-react';

interface ServicesProps {
  onOpenContactModal: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenContactModal }) => {
  const services = [
    {
      id: 'seo',
      icon: <Search className="w-12 h-12" />,
      title: "SEO & Digital Strategy",
      description: "Boost your online visibility and drive organic traffic with data-driven SEO strategies tailored to your industry.",
      features: [
        "Comprehensive keyword research & strategy",
        "Technical SEO optimization",
        "Content optimization for conversions",
        "Local SEO for businesses",
        "SEO audits & performance reporting",
        "Competitor analysis & insights"
      ],
      popular: false
    },
    {
      id: 'web-development',
      icon: <Code className="w-12 h-12" />,
      title: "Web Development & Design",
      description: "Custom websites that convert visitors into customers with modern design and seamless user experience.",
      features: [
        "Responsive web design",
        "Mobile-first development",
        "E-commerce & booking systems",
        "Easy-to-use CMS integration",
        "Performance optimization",
        "Ongoing maintenance & support"
      ],
      popular: true
    },
    {
      id: 'paid-ads',
      icon: <Target className="w-12 h-12" />,
      title: "Paid Advertising (PPC)",
      description: "Maximize your ad spend with targeted Google Ads and social media campaigns that deliver measurable results.",
      features: [
        "Google Ads management & optimization",
        "Facebook & Instagram advertising",
        "Professional LinkedIn advertising",
        "Campaign optimization & A/B testing",
        "Conversion tracking & analytics",
        "Detailed performance reporting"
      ],
      popular: false
    },
    {
      id: 'social-media',
      icon: <Users className="w-12 h-12" />,
      title: "Social Media Marketing",
      description: "Build brand awareness and engage your audience across all major social media platforms.",
      features: [
        "Social media strategy development",
        "Content creation & curation",
        "Community management",
        "Influencer partnerships",
        "Social media advertising",
        "Analytics & performance tracking"
      ],
      popular: false
    },
    {
      id: 'email-marketing',
      icon: <Mail className="w-12 h-12" />,
      title: "Email Marketing",
      description: "Nurture leads and retain customers with automated email campaigns that drive conversions.",
      features: [
        "Email automation & workflows",
        "Newsletter campaigns",
        "List segmentation & targeting",
        "A/B testing & optimization",
        "Engagement performance tracking",
        "Lead nurturing sequences"
      ],
      popular: false
    },
    {
      id: 'content-creation',
      icon: <Video className="w-12 h-12" />,
      title: "Content Creation",
      description: "Engaging video and written content that showcases your brand and builds audience trust.",
      features: [
        "Video production & editing",
        "Content strategy development",
        "Trend analysis & insights",
        "Professional editing & post-production",
        "Multi-platform optimization",
        "Content performance analytics"
      ],
      popular: false
    },
    {
      id: 'branding',
      icon: <Palette className="w-12 h-12" />,
      title: "Branding & Design",
      description: "Develop compelling brand messaging and visual identities that resonate with your target audience.",
      features: [
        "Brand strategy development",
        "Logo design & visual identity",
        "Brand guidelines creation",
        "Marketing materials design",
        "Brand positioning & messaging",
        "Brand consistency management"
      ],
      popular: false
    },
    {
      id: 'cro',
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Conversion Rate Optimization",
      description: "Maximize your website's potential to convert visitors into customers through data-driven optimization.",
      features: [
        "Conversion audits & analysis",
        "A/B testing & experimentation",
        "User experience optimization",
        "Landing page optimization",
        "Analytics setup & tracking",
        "Performance reporting & insights"
      ],
      popular: false
    },
    {
      id: 'ndis-marketing',
      icon: <Shield className="w-12 h-12" />,
      title: "NDIS Marketing Specialist",
      description: "Specialized digital marketing solutions for NDIS providers and disability support services.",
      features: [
        "NDIS-specific SEO strategies",
        "Accessibility-compliant websites",
        "Participant-focused advertising",
        "Community engagement strategies",
        "NDIS compliance & reporting",
        "Disability sector expertise"
      ],
      popular: false
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "We analyze your business, target market, and customer needs to develop a comprehensive digital marketing strategy."
    },
    {
      step: "02",
      title: "Implementation",
      description: "Our specialist team executes the strategy with precision, focusing on your business goals and target audience."
    },
    {
      step: "03",
      title: "Optimization",
      description: "We continuously monitor and optimize campaigns for maximum performance and return on investment."
    },
    {
      step: "04",
      title: "Growth & Reporting",
      description: "Regular reporting on performance metrics and strategic adjustments to ensure continued business growth."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-4">
            Our Services
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Comprehensive digital marketing solutions designed to accelerate your growth and maximize ROI. 
            From strategy to execution, we've got you covered.
          </p>
          
          <button
            onClick={onOpenContactModal}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
          >
            <span>Get Custom Quote</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id} className={`group relative p-8 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border transition-all duration-300 hover:transform hover:scale-105 ${
                service.popular 
                  ? 'border-blue-400/60 ring-2 ring-blue-400/30' 
                  : 'border-blue-500/20 hover:border-blue-400/40'
              }`}>
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center mb-6 text-white">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-blue-300">{service.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-blue-500/20 pt-6">
                    <button
                      onClick={onOpenContactModal}
                      className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Proven Process
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A proven methodology that delivers consistent results across all industries and business types.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-blue-300">{step.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{step.description}</p>
                </div>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent transform translate-x-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Why Businesses Choose MegaSpace?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Proven Results</h3>
              <p className="text-slate-300 leading-relaxed">
                Our data-driven strategies have delivered an average 250% ROI increase for businesses across Australia.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Expert Team</h3>
              <p className="text-slate-300 leading-relaxed">
                Our certified specialists understand multiple industries and stay ahead of digital trends to ensure your business reaches its target audience effectively.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Transparent Reporting</h3>
              <p className="text-slate-300 leading-relaxed">
                Real-time dashboards and detailed monthly reports keep you informed of campaign performance and business growth metrics.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Guaranteed Satisfaction</h3>
              <p className="text-slate-300 leading-relaxed">
                30-day satisfaction guarantee with 24-hour response times. Your business success is our top priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Let's discuss how our specialized services can help you achieve your business goals. Book a free consultation 
            and discover the perfect solution for your business needs.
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

export default Services;