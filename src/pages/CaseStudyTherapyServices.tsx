import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, TrendingUp, Target, CheckCircle, BarChart3, Award, ArrowRight, Heart } from 'lucide-react';

const CaseStudyTherapyServices = () => {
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
                  <span>8 Month Project</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Completed 2024</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
                Therapy Services Expansion
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                How Therapeutic Pathways revolutionized their participant connections and achieved 450% growth in referrals through strategic content marketing and professional networking.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full">Content Marketing</span>
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-sm rounded-full">Professional Networking</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full">NDIS Outreach</span>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Therapy Services" 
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
              <div className="text-4xl font-bold text-blue-400 mb-2">450%</div>
              <div className="text-slate-400">Participant Referrals</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">320%</div>
              <div className="text-slate-400">Professional Network</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">380%</div>
              <div className="text-slate-400">Therapy Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">250%</div>
              <div className="text-slate-400">Service Expansion</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg prose-invert max-w-none">
          
          {/* Introduction */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Introduction</h2>
            </div>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Allied health therapy services play a crucial role in the NDIS ecosystem, yet many providers struggle to build the professional networks and participant connections needed for sustainable growth. Therapeutic Pathways, a specialized allied health practice, exemplifies how strategic content marketing and professional networking can transform a therapy practice from limited referrals to becoming a sought-after provider in the NDIS community.
            </p>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Through an 8-month comprehensive strategy focusing on educational content creation, professional relationship building, and targeted NDIS outreach, we achieved a 450% increase in participant referrals and established Therapeutic Pathways as a leading allied health provider in their region.
            </p>
          </div>

          {/* Client Background */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Client Background</h2>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20 mb-6">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">About Therapeutic Pathways</h3>
              <ul className="space-y-2 text-slate-300">
                <li><strong>Company:</strong> Therapeutic Pathways</li>
                <li><strong>Industry:</strong> NDIS Allied Health Services</li>
                <li><strong>Location:</strong> Perth, Western Australia</li>
                <li><strong>Team Size:</strong> 8 allied health professionals</li>
                <li><strong>Years Operating:</strong> 4 years</li>
                <li><strong>Services:</strong> Occupational therapy, speech pathology, physiotherapy, psychology</li>
                <li><strong>Specializations:</strong> Autism support, developmental delays, acquired brain injury</li>
              </ul>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              Therapeutic Pathways was founded by a team of experienced allied health professionals who recognized the need for specialized, participant-centered therapy services within the NDIS framework. With expertise across multiple disciplines, they had the clinical skills to make a significant impact but struggled to connect with the participants who could benefit most from their services.
            </p>
          </div>

          {/* Problem */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-400 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">The Problem</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Therapeutic Pathways faced the common challenge of many specialized allied health providers: having excellent clinical skills but limited visibility within the NDIS referral network and participant community.
            </p>
            
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl p-6 border border-red-500/20 mb-6">
              <h3 className="text-xl font-semibold text-red-300 mb-4">Key Challenges Identified</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Limited Referral Network:</strong> Relying on a small number of referral sources for new participants</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Low Participant Awareness:</strong> NDIS participants unaware of their specialized services and expertise</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Professional Isolation:</strong> Limited connections with other NDIS providers and support coordinators</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Generic Marketing:</strong> Unable to effectively communicate their specialized expertise and outcomes</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Capacity Underutilization:</strong> Therapists working below capacity due to insufficient referrals</span>
                </li>
              </ul>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              The core issue was a disconnect between their clinical excellence and market visibility. Despite having the expertise to deliver life-changing outcomes for NDIS participants, Therapeutic Pathways remained largely unknown within the broader NDIS ecosystem, limiting their ability to help those who needed their services most.
            </p>
          </div>

          {/* Strategy */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-400 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Our Strategy</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Our strategy focused on establishing Therapeutic Pathways as a thought leader in NDIS allied health services through educational content creation, strategic professional networking, and targeted outreach to key stakeholders in the NDIS ecosystem.
            </p>
            
            <div className="space-y-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 1: Educational Content Foundation (Months 1-3)</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Development of comprehensive resource library addressing common NDIS therapy needs</li>
                  <li>• Creation of condition-specific guides for autism, developmental delays, and brain injury</li>
                  <li>• Video content series featuring therapy techniques and participant success stories</li>
                  <li>• Blog content optimized for NDIS-related searches and professional referrals</li>
                  <li>• Downloadable resources for participants, families, and referring professionals</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 2: Professional Network Development (Months 3-6)</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Strategic outreach to NDIS support coordinators and plan managers</li>
                  <li>• Professional development workshops for NDIS providers and coordinators</li>
                  <li>• Collaboration partnerships with complementary NDIS service providers</li>
                  <li>• Speaking engagements at NDIS conferences and professional events</li>
                  <li>• LinkedIn networking strategy targeting key NDIS professionals</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 3: Targeted NDIS Outreach (Months 6-8)</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Direct outreach campaigns to NDIS participants and families</li>
                  <li>• Email marketing sequences for different therapy specializations</li>
                  <li>• Community workshop series on therapy topics and NDIS navigation</li>
                  <li>• Referral partner program with incentives and tracking systems</li>
                  <li>• Online booking system optimization for improved conversion rates</li>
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
              <h2 className="text-3xl font-bold text-blue-300">Results Achieved</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              The transformation was extraordinary. Within 8 months, Therapeutic Pathways evolved from a struggling practice with limited referrals to a thriving allied health provider with a robust professional network and consistent participant flow.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-lg font-semibold text-green-300 mb-4">Referral & Network Growth</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>450% increase</strong> in participant referrals from multiple sources</li>
                  <li>• <strong>320% expansion</strong> of professional network and partnerships</li>
                  <li>• <strong>85+ new referral partners</strong> including support coordinators and GPs</li>
                  <li>• <strong>200% increase</strong> in professional workshop attendance</li>
                  <li>• <strong>150% growth</strong> in LinkedIn professional connections</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-4">Business Impact Results</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>380% increase</strong> in therapy bookings and participant onboarding</li>
                  <li>• <strong>250% service expansion</strong> with new therapy programs launched</li>
                  <li>• <strong>90% therapist utilization</strong> rate achieved across all disciplines</li>
                  <li>• <strong>4 new therapists</strong> hired to meet increased demand</li>
                  <li>• <strong>95% participant satisfaction</strong> rating maintained throughout growth</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-xl p-6 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Long-term Impact</h3>
              <p className="text-slate-300 text-sm">
                The 450% increase in participant referrals has enabled Therapeutic Pathways to expand their team and launch specialized programs that were previously not viable. The strong professional network they've built continues to generate consistent referrals, while their thought leadership position has made them a go-to resource for complex cases. Most importantly, they're now able to help significantly more NDIS participants achieve their therapy goals and improve their quality of life.
              </p>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-400 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Client Testimonial</h2>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-8 border border-blue-500/20">
              <blockquote className="text-xl text-slate-300 leading-relaxed mb-6 italic">
                "The transformation MegaSpace brought to our practice has been nothing short of remarkable. The 450% increase in referrals means we're now helping so many more NDIS participants achieve their therapy goals. But what impressed us most was how they helped us build genuine relationships within the NDIS community. We're no longer just another therapy provider—we're recognized as specialists and thought leaders. The professional network we've built continues to grow, and our therapists are finally working at full capacity, doing what they love most: helping people. The content strategy they developed has positioned us as the go-to resource for complex cases, and the referral partnerships have created a sustainable growth model for our practice."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">TP</span>
                </div>
                <div>
                  <div className="font-semibold text-blue-300">Dr. Rachel Chen</div>
                  <div className="text-slate-400 text-sm">Clinical Director, Therapeutic Pathways</div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-8 border border-cyan-500/30 text-center">
            <h3 className="text-2xl font-bold text-cyan-300 mb-4">Ready to Expand Your Therapy Practice?</h3>
            <p className="text-slate-300 mb-6">
              Discover how our content marketing and professional networking strategies can help your allied health practice build a strong referral network and connect with more NDIS participants who need your specialized services.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
            >
              <span>Get Your Free Therapy Practice Growth Strategy</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyTherapyServices;