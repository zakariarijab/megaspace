import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Target, ArrowRight, ExternalLink, Calendar } from 'lucide-react';

interface CaseStudiesProps {
  onOpenContactModal: () => void;
}

const CaseStudies: React.FC<CaseStudiesProps> = ({ onOpenContactModal }) => {
  const caseStudies = [
    {
      id: 1,
      title: "NDIS Provider Participant Growth",
      client: "Ability Support Services",
      industry: "NDIS Support Coordination",
      challenge: "Low participant inquiries and poor local visibility",
      solution: "NDIS-focused SEO strategy + accessibility optimization",
      results: [
        { metric: "Participant Inquiries", value: "380%" },
        { metric: "Local Visibility", value: "420%" },
        { metric: "Service Bookings", value: "290%" },
        { metric: "Community Engagement", value: "350%" }
      ],
      description: "A growing NDIS support coordination service transformed their participant engagement through our specialized digital marketing approach.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["NDIS SEO", "Accessibility", "Local Marketing"],
      duration: "6 months"
    },
    {
      id: 2,
      title: "Community Living Support Growth",
      client: "Independent Living Solutions",
      industry: "NDIS Community Living",
      challenge: "Limited local visibility and participant connections",
      solution: "Local NDIS SEO + targeted advertising + community engagement",
      results: [
        { metric: "Participant Connections", value: "340%" },
        { metric: "Local NDIS Rankings", value: "#1 Position" },
        { metric: "Cost Per Inquiry", value: "-55%" },
        { metric: "Service Growth", value: "280%" }
      ],
      description: "A community living support provider became the leading choice in their region through strategic NDIS-focused marketing.",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Local NDIS SEO", "Targeted Ads", "Community Engagement"],
      duration: "4 months"
    },
    {
      id: 3,
      title: "Therapy Services Expansion",
      client: "Therapeutic Pathways",
      industry: "NDIS Allied Health",
      challenge: "Limited referrals and low participant awareness",
      solution: "Content marketing + professional networking + email outreach",
      results: [
        { metric: "Participant Referrals", value: "450%" },
        { metric: "Professional Network", value: "320%" },
        { metric: "Therapy Bookings", value: "380%" },
        { metric: "Service Expansion", value: "250%" }
      ],
      description: "An allied health therapy service revolutionized their participant connections and significantly expanded their NDIS services.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Content Marketing", "Professional Networking", "NDIS Outreach"],
      duration: "8 months"
    },
    {
      id: 4,
      title: "Disability Accommodation Growth",
      client: "Accessible Homes Network",
      industry: "NDIS Accommodation",
      challenge: "Low awareness and participant inquiries across multiple locations",
      solution: "Social media marketing + community partnerships + participant testimonials",
      results: [
        { metric: "Social Engagement", value: "520%" },
        { metric: "Participant Retention", value: "290%" },
        { metric: "Accommodation Inquiries", value: "410%" },
        { metric: "New Locations", value: "8 Properties" }
      ],
      description: "A disability accommodation provider amplified their community presence and participant satisfaction across all locations.",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Social Media", "Community Partnerships", "NDIS Branding"],
      duration: "12 months"
    },
    {
      id: 5,
      title: "Day Program Service Growth",
      client: "Community Connections Hub",
      industry: "NDIS Day Programs",
      challenge: "Participant enrollment and community awareness",
      solution: "Local SEO + community engagement + accessible content marketing",
      results: [
        { metric: "New Participants", value: "360%" },
        { metric: "Community Reviews", value: "4.9/5 Rating" },
        { metric: "Website Accessibility", value: "100% WCAG" },
        { metric: "Program Enrollments", value: "320%" }
      ],
      description: "A day program service expanded their participant base while building a stellar community reputation.",
      image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Local NDIS SEO", "Community Engagement", "Accessible Content"],
      duration: "6 months"
    },
    {
      id: 6,
      title: "Assistive Technology Connections",
      client: "TechAbility Solutions",
      industry: "NDIS Assistive Technology",
      challenge: "Complex participant needs and limited digital presence",
      solution: "Educational content + professional networking + automated follow-up",
      results: [
        { metric: "Participant Inquiries", value: "390%" },
        { metric: "Assessment Time", value: "-40% Faster" },
        { metric: "Technology Matches", value: "85% Success" },
        { metric: "Participant Satisfaction", value: "95%" }
      ],
      description: "An assistive technology provider built a robust digital system for connecting participants with life-changing technology solutions.",
      image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Educational Content", "Professional Networks", "NDIS Automation"],
      duration: "10 months"
    }
  ];

  const industries = [
    { name: "E-commerce", count: 15 },
    { name: "SaaS", count: 12 },
    { name: "Healthcare", count: 8 },
    { name: "Professional Services", count: 10 },
    { name: "Manufacturing", count: 6 },
    { name: "Food & Beverage", count: 7 },
    { name: "Support Coordination", count: 18 },
    { name: "Allied Health", count: 15 },
    { name: "Community Living", count: 12 },
    { name: "Day Programs", count: 14 },
    { name: "Assistive Technology", count: 8 },
    { name: "Accommodation", count: 10 }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-4">
            NDIS Success Stories
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Real results from real NDIS providers. See how we've helped disability support services across Australia 
            connect with more participants and grow their life-changing services.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">300%</div>
              <div className="text-slate-400">Average Participant Inquiries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">85+</div>
              <div className="text-slate-400">NDIS Providers Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">98%</div>
              <div className="text-slate-400">Provider Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">1000+</div>
              <div className="text-slate-400">Participants Connected</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="group relative bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 hover:border-cyan-400/60 transition-all duration-500 overflow-hidden hover:transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/25">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  {/* Image */}
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={study.image} 
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 group-hover:brightness-110 group-hover:contrast-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent group-hover:from-slate-900/60 transition-all duration-500 pointer-events-none"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-wrap gap-2">
                        {study.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full group-hover:bg-cyan-500/30 group-hover:text-cyan-200 transition-all duration-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">{study.duration}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 text-blue-300 group-hover:text-cyan-200 group-hover:brightness-125 transition-all duration-300">{study.title}</h3>
                    <div className="text-slate-400 mb-4">
                      <span className="font-medium group-hover:text-blue-300 transition-colors duration-300">{study.client}</span> • <span className="group-hover:text-slate-300 transition-colors duration-300">{study.industry}</span>
                    </div>
                    
                    <p className="text-slate-300 leading-relaxed mb-6 group-hover:text-slate-200 group-hover:brightness-110 transition-all duration-300">{study.description}</p>
                    
                    {/* Results Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {study.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="text-center p-3 bg-slate-800/50 rounded-lg group-hover:bg-slate-700/60 group-hover:border group-hover:border-cyan-500/30 transition-all duration-300">
                          <div className="text-xl font-bold text-blue-400 mb-1 group-hover:text-cyan-300 group-hover:brightness-125 group-hover:scale-105 transition-all duration-300">{result.value}</div>
                          <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">{result.metric}</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Link 
                          to={`/case-studies/${study.id === 1 ? 'ndis-provider-growth' : 
                               study.id === 2 ? 'community-living-growth' : 
                               study.id === 3 ? 'therapy-services-expansion' :
                               study.id === 4 ? 'disability-accommodation-growth' :
                               study.id === 5 ? 'day-program-growth' : 'assistive-technology-connections'}`}
                          className="inline-flex items-center space-x-2 text-blue-400 hover:text-cyan-300 hover:underline font-medium transition-all duration-300 hover:scale-105"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>View Full Case Study</span>
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                      <button
                        onClick={onOpenContactModal}
                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold rounded-full group-hover:from-cyan-500 group-hover:to-blue-500 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-105 transition-all duration-300"
                      >
                        <span>Get Similar Results</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Industries We Serve
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our proven strategies work across diverse industries, delivering consistent results regardless of your market.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="flex items-center justify-between p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
                <span className="text-lg font-medium text-blue-300">{industry.name}</span>
                <span className="text-slate-400">{industry.count} projects</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Success Formula
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Strategic Analysis</h3>
              <p className="text-slate-300 leading-relaxed">
                Deep dive into your business, market, and competitors to identify the biggest opportunities for growth.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Data-Driven Execution</h3>
              <p className="text-slate-300 leading-relaxed">
                Implement proven strategies with continuous optimization based on real-time performance data.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-300">Scalable Growth</h3>
              <p className="text-slate-300 leading-relaxed">
                Build sustainable systems that continue delivering results as your business grows and evolves.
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
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Our proven strategies work across all industries, delivering consistent growth results for businesses of all sizes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOpenContactModal}
              className="group relative px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Book Strategy Call</span>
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
      </section>
    </div>
  );
};

export default CaseStudies;