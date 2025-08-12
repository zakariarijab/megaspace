import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, TrendingUp, Target, CheckCircle, BarChart3, Award } from 'lucide-react';

const CaseStudyNDISProvider = () => {
  return (
    <div className="pt-20 min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="relative py-16 px-4 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/case-studies" 
            className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-4 text-sm text-slate-400 mb-6">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>6 Month Project</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Completed 2024</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
                NDIS Provider Participant Growth
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                How Ability Support Services transformed their participant engagement and achieved 380% growth in inquiries through strategic NDIS-focused digital marketing.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full">NDIS SEO</span>
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-sm rounded-full">Accessibility</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full">Local Marketing</span>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="NDIS Support Services" 
                className="w-full h-80 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Overview */}
      <section className="relative py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">380%</div>
              <div className="text-slate-400">Participant Inquiries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">420%</div>
              <div className="text-slate-400">Local Visibility</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">290%</div>
              <div className="text-slate-400">Service Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">350%</div>
              <div className="text-slate-400">Community Engagement</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg prose-invert max-w-none">
          
          {/* Overview */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Overview</h2>
            </div>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Ability Support Services, a growing NDIS support coordination provider in Melbourne, partnered with MegaSpace to address declining participant inquiries and poor local search visibility. Through a comprehensive 6-month digital marketing strategy focused on NDIS-specific SEO, accessibility optimization, and local community engagement, we achieved a 380% increase in participant inquiries and established them as the leading support coordination service in their region.
            </p>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20 mb-6">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">Company Profile</h3>
              <ul className="space-y-2 text-slate-300">
                <li><strong>Company:</strong> Ability Support Services</li>
                <li><strong>Industry:</strong> NDIS Support Coordination</li>
                <li><strong>Location:</strong> Melbourne, Victoria</li>
                <li><strong>Team Size:</strong> 12 support coordinators</li>
                <li><strong>Years Operating:</strong> 3 years</li>
                <li><strong>Services:</strong> Support coordination, plan management, community connections</li>
              </ul>
            </div>
          </div>

          {/* Challenges */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-400 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Challenges</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              When Ability Support Services approached MegaSpace, they were facing significant challenges that threatened their growth and ability to serve the NDIS community effectively.
            </p>
            
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl p-6 border border-red-500/20 mb-6">
              <h3 className="text-xl font-semibold text-red-300 mb-4">Key Challenges Identified</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Poor Search Visibility:</strong> Ranking on page 3-4 for key NDIS terms like "support coordination Melbourne"</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Declining Inquiries:</strong> 60% decrease in participant inquiries over 8 months</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Accessibility Issues:</strong> Website failed WCAG 2.1 AA compliance standards</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Generic Messaging:</strong> Content didn't address specific NDIS participant needs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Limited Local Presence:</strong> Minimal visibility in local NDIS community networks</span>
                </li>
              </ul>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              The core issue was that Ability Support Services was invisible to their target audience when they needed them most. NDIS participants and their families were searching for support coordination services but couldn't find Ability Support Services among the top results.
            </p>
          </div>

          {/* Strategy */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Strategy</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              MegaSpace developed a comprehensive NDIS-focused digital marketing strategy that addressed each challenge systematically. Our approach centered on three core pillars: NDIS-specific SEO optimization, accessibility compliance, and community engagement.
            </p>
            
            <div className="space-y-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 1: NDIS-Specific SEO Strategy</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Comprehensive keyword research focusing on NDIS terminology and local searches</li>
                  <li>• Content optimization for terms like "NDIS support coordination," "plan management," and location-specific queries</li>
                  <li>• Technical SEO improvements including site speed, mobile optimization, and structured data</li>
                  <li>• Local SEO optimization with Google My Business and local directory listings</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 2: Accessibility & Compliance Optimization</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Full WCAG 2.1 AA compliance implementation</li>
                  <li>• Screen reader optimization and keyboard navigation improvements</li>
                  <li>• Color contrast adjustments and alternative text for all images</li>
                  <li>• Easy-to-read content formatting and clear navigation structure</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 3: Content & Community Engagement</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• NDIS-focused content creation addressing common participant questions</li>
                  <li>• Success stories and testimonials from existing participants</li>
                  <li>• Educational resources about NDIS processes and rights</li>
                  <li>• Community partnership development and local networking</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Results</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              The results exceeded all expectations. Within 6 months, Ability Support Services transformed from a struggling provider with declining inquiries to the leading support coordination service in their region.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-lg font-semibold text-green-300 mb-4">Traffic & Visibility Metrics</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>380% increase</strong> in participant inquiries</li>
                  <li>• <strong>420% improvement</strong> in local search visibility</li>
                  <li>• <strong>Page 1 rankings</strong> for 15+ NDIS keywords</li>
                  <li>• <strong>290% increase</strong> in organic website traffic</li>
                  <li>• <strong>85% improvement</strong> in Google My Business views</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-4">Business Impact Metrics</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>290% increase</strong> in service bookings</li>
                  <li>• <strong>350% growth</strong> in community engagement</li>
                  <li>• <strong>65% improvement</strong> in conversion rate</li>
                  <li>• <strong>40% reduction</strong> in cost per acquisition</li>
                  <li>• <strong>95% participant satisfaction</strong> rating maintained</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-xl p-6 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Long-term Impact</h3>
              <p className="text-slate-300 text-sm">
                The 380% increase in participant inquiries represents more than just business growth—it means hundreds of NDIS participants and their families found the support they needed. The accessibility improvements ensured that people with disabilities could easily access information and services, while the community partnerships created lasting relationships that continue to benefit participants.
              </p>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-400 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Client Testimonial</h2>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-8 border border-blue-500/20">
              <blockquote className="text-xl text-slate-300 leading-relaxed mb-6 italic">
                "Working with MegaSpace has been transformational for our organization. Not only did they help us achieve a 380% increase in participant inquiries, but they truly understood the NDIS landscape and the importance of accessibility. Their approach wasn't just about rankings—it was about connecting us with the participants who needed our services most. The team's expertise in NDIS marketing is unmatched, and their commitment to our success was evident every step of the way."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">AS</span>
                </div>
                <div>
                  <div className="font-semibold text-blue-300">Sarah Mitchell</div>
                  <div className="text-slate-400 text-sm">Operations Manager, Ability Support Services</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-8 border border-cyan-500/30 text-center">
            <h3 className="text-2xl font-bold text-cyan-300 mb-4">Ready to Transform Your NDIS Marketing?</h3>
            <p className="text-slate-300 mb-6">
              See how our specialized NDIS marketing strategies can help your organization connect with more participants and grow your impact in the disability community.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
            >
              <span>Get Your NDIS Marketing Strategy</span>
              <TrendingUp className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyNDISProvider;