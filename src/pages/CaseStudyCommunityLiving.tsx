import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, TrendingUp, Target, CheckCircle, BarChart3, Award, MapPin } from 'lucide-react';

const CaseStudyCommunityLiving = () => {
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
                  <span>4 Month Project</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Completed 2024</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
                Community Living Support Growth
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                How Independent Living Solutions became the #1 choice for NDIS community living support in their region through strategic local SEO and targeted advertising.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full">Local NDIS SEO</span>
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-sm rounded-full">Targeted Ads</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full">Community Engagement</span>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Community Living Support" 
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
              <div className="text-4xl font-bold text-blue-400 mb-2">340%</div>
              <div className="text-slate-400">Participant Connections</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">#1</div>
              <div className="text-slate-400">Local NDIS Rankings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">-55%</div>
              <div className="text-slate-400">Cost Per Inquiry</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">280%</div>
              <div className="text-slate-400">Service Growth</div>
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
              Independent Living Solutions, a community living support provider serving the outer suburbs of Brisbane, faced intense local competition and struggled to connect with NDIS participants seeking independent living support. Through a targeted 4-month campaign focusing on local NDIS SEO, strategic advertising, and community engagement, we achieved a 340% increase in participant connections and established them as the #1 ranked provider in their service area.
            </p>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20 mb-6">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">Company Profile</h3>
              <ul className="space-y-2 text-slate-300">
                <li><strong>Company:</strong> Independent Living Solutions</li>
                <li><strong>Industry:</strong> NDIS Community Living Support</li>
                <li><strong>Location:</strong> Brisbane Outer Suburbs, Queensland</li>
                <li><strong>Team Size:</strong> 25 support workers</li>
                <li><strong>Years Operating:</strong> 5 years</li>
                <li><strong>Services:</strong> Independent living skills, community access, daily living support</li>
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
              Independent Living Solutions faced unique challenges in the competitive Brisbane market, where participants were spread across a wide geographic area and multiple providers offered similar services.
            </p>
            
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl p-6 border border-red-500/20 mb-6">
              <h3 className="text-xl font-semibold text-red-300 mb-4">Key Challenges Identified</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Invisible Online Presence:</strong> Not ranking for any local NDIS community living searches</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Geographic Challenges:</strong> Serving multiple suburbs with varying search behaviors</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>High Competition:</strong> 15+ established providers in the same service area</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Limited Digital Marketing:</strong> No structured online marketing strategy</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Declining Referrals:</strong> Traditional referral sources becoming less reliable</span>
                </li>
              </ul>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              The primary challenge was market invisibility. Despite providing excellent services, Independent Living Solutions was essentially invisible to NDIS participants searching online for community living support.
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
              Our strategy focused on dominating local search results through hyper-targeted local SEO, strategic paid advertising, and authentic community engagement. We developed a multi-channel approach that addressed both immediate visibility needs and long-term organic growth.
            </p>
            
            <div className="space-y-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 1: Hyper-Local SEO Strategy</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Location-specific landing pages for each service suburb</li>
                  <li>• Google My Business optimization with location extensions</li>
                  <li>• Local citation building across Brisbane directories</li>
                  <li>• Suburb-specific content addressing local community needs</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 2: Targeted Advertising Campaign</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Geographic targeting for specific Brisbane suburbs</li>
                  <li>• NDIS-specific ad copy and landing pages</li>
                  <li>• Demographic targeting for NDIS participants and families</li>
                  <li>• Retargeting campaigns for website visitors</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Phase 3: Community Engagement & Content</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Local community event participation and sponsorship</li>
                  <li>• Educational content about independent living skills</li>
                  <li>• Success stories from local participants</li>
                  <li>• Partnerships with local disability organizations</li>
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
              The transformation was remarkable. Within 4 months, Independent Living Solutions went from being virtually invisible online to becoming the #1 ranked community living support provider in their region.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-lg font-semibold text-green-300 mb-4">Search & Visibility Results</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>#1 position</strong> for "community living support Brisbane"</li>
                  <li>• <strong>340% increase</strong> in participant connections</li>
                  <li>• <strong>Page 1 rankings</strong> for 25+ local NDIS terms</li>
                  <li>• <strong>450% increase</strong> in Google My Business views</li>
                  <li>• <strong>280% growth</strong> in organic website traffic</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-4">Business Impact Results</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• <strong>280% increase</strong> in service growth</li>
                  <li>• <strong>55% reduction</strong> in cost per inquiry</li>
                  <li>• <strong>70% improvement</strong> in lead quality</li>
                  <li>• <strong>8 new staff</strong> hired to meet demand</li>
                  <li>• <strong>4.9/5 star</strong> Google rating maintained</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-xl p-6 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Long-term Impact</h3>
              <p className="text-slate-300 text-sm">
                The 340% increase in participant connections has enabled Independent Living Solutions to expand their team and help more people achieve their independent living goals. The #1 ranking position represents more than just SEO success—it reflects the trust and recognition they've earned within the NDIS community.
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
                "The results MegaSpace delivered exceeded our wildest expectations. Going from invisible to #1 in our local market in just 4 months seemed impossible, but their hyper-local SEO strategy and deep understanding of the NDIS landscape made it happen. The 340% increase in participant connections has allowed us to help so many more people achieve their independent living goals. Their team didn't just improve our rankings—they transformed our entire business."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">IL</span>
                </div>
                <div>
                  <div className="font-semibold text-blue-300">Marcus Thompson</div>
                  <div className="text-slate-400 text-sm">Director, Independent Living Solutions</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-8 border border-cyan-500/30 text-center">
            <h3 className="text-2xl font-bold text-cyan-300 mb-4">Ready to Dominate Your Local NDIS Market?</h3>
            <p className="text-slate-300 mb-6">
              Discover how our local SEO and targeted advertising strategies can help your NDIS organization become the leading choice in your service area.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
            >
              <span>Get Your Local SEO Strategy</span>
              <MapPin className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCommunityLiving;