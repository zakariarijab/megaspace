import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Share2, TrendingUp, Target, BarChart3, DollarSign, Users, Eye, Heart } from 'lucide-react';

const SocialMediaROIArticle = () => {
  return (
    <div className="pt-20 min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="relative py-16 px-4 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-800">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/blog" 
            className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>
          
          <div className="mb-8">
            <div className="flex items-center space-x-4 text-sm text-slate-400 mb-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>January 10, 2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>7 min read</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Emily Rodriguez</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
              Social Media ROI: Measuring Success Beyond Vanity Metrics
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              Stop focusing on likes and followers. Here's how to measure real ROI from your social media marketing efforts and prove the business value of your campaigns.
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full hover:bg-blue-600/30 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              <span>Share Article</span>
            </button>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-cyan-300 text-sm rounded-full border border-cyan-500/30">
              Social Media
            </span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg prose-invert max-w-none">
          
          {/* Introduction */}
          <div className="mb-12">
            <img 
              src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Social Media Analytics" 
              className="w-full h-64 object-cover rounded-2xl mb-8"
            />
            
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              In the world of social media marketing, it's easy to get caught up in vanity metrics—likes, followers, shares, and comments. While these metrics can indicate engagement, they don't necessarily translate to business value. The real question every business owner should ask is: "How is my social media investment contributing to my bottom line?"
            </p>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Measuring true social media ROI requires a strategic approach that connects social media activities to tangible business outcomes. This comprehensive guide will show you how to move beyond surface-level metrics and implement a measurement framework that demonstrates real business impact.
            </p>
          </div>

          {/* Section 1 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">The Problem with Vanity Metrics</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Vanity metrics are measurements that look impressive on the surface but don't provide meaningful insights into business performance. They can be misleading and often don't correlate with revenue generation or business growth.
            </p>
            
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl p-6 border border-red-500/20 mb-6">
              <h3 className="text-xl font-semibold text-red-300 mb-4">Common Vanity Metrics to Avoid Obsessing Over:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-orange-300 mb-2">Follower Count</h4>
                  <p className="text-slate-300 text-sm">High follower counts don't guarantee engagement or conversions. Quality over quantity matters more.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-300 mb-2">Likes and Hearts</h4>
                  <p className="text-slate-300 text-sm">Easy to give but don't indicate purchase intent or brand loyalty.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-300 mb-2">Impressions</h4>
                  <p className="text-slate-300 text-sm">Shows reach but not engagement quality or conversion potential.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-300 mb-2">Share Count</h4>
                  <p className="text-slate-300 text-sm">Shares can be positive or negative and don't always drive business results.</p>
                </div>
              </div>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              While these metrics aren't entirely useless, they should be viewed as supporting indicators rather than primary success measures. The key is understanding what drives actual business value and focusing your measurement efforts there.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Meaningful ROI Metrics That Matter</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              True social media ROI measurement focuses on metrics that directly correlate with business objectives. These metrics provide actionable insights that can guide strategy and budget allocation decisions.
            </p>
            
            <div className="space-y-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Revenue-Focused Metrics</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Social Commerce Revenue:</strong> Direct sales generated through social media platforms and social shopping features.
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Attributed Revenue:</strong> Sales that can be traced back to social media touchpoints in the customer journey.
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Customer Lifetime Value (CLV):</strong> The total value of customers acquired through social media channels.
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Conversion-Focused Metrics</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start space-x-3">
                    <BarChart3 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Conversion Rate:</strong> Percentage of social media visitors who complete desired actions (purchases, sign-ups, downloads).
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <BarChart3 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Cost Per Acquisition (CPA):</strong> The cost to acquire a customer through social media marketing efforts.
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <BarChart3 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Lead Quality Score:</strong> Assessment of lead quality based on engagement level and conversion probability.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Setting Up ROI Measurement Framework</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Creating an effective ROI measurement system requires proper setup, tracking mechanisms, and regular analysis. Here's how to build a comprehensive framework:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">Step 1: Define Clear Objectives</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Set specific, measurable business goals</li>
                  <li>• Align social media objectives with business objectives</li>
                  <li>• Establish baseline metrics for comparison</li>
                  <li>• Create realistic timelines for achievement</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">Step 2: Implement Tracking Systems</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Set up UTM parameters for all social links</li>
                  <li>• Configure Google Analytics goals and events</li>
                  <li>• Implement Facebook Pixel and other platform pixels</li>
                  <li>• Use social media management tools with analytics</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-6 border border-cyan-500/30 mb-6">
              <h3 className="text-lg font-semibold text-cyan-300 mb-3">💡 Pro Tip: Attribution Modeling</h3>
              <p className="text-slate-300 text-sm">
                Use multi-touch attribution models to understand how social media contributes to conversions throughout the customer journey. Social media often plays an important role in awareness and consideration phases, even if it's not the final touchpoint before conversion.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Platform-Specific ROI Strategies</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Different social media platforms serve different purposes in the customer journey. Understanding each platform's strengths helps optimize ROI measurement and strategy.
            </p>
            
            <div className="space-y-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">Facebook & Instagram</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-cyan-300 mb-2">Best For:</h4>
                    <ul className="text-slate-300 text-sm space-y-1">
                      <li>• Direct response advertising</li>
                      <li>• E-commerce sales</li>
                      <li>• Lead generation</li>
                      <li>• Brand awareness campaigns</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-cyan-300 mb-2">Key ROI Metrics:</h4>
                    <ul className="text-slate-300 text-sm space-y-1">
                      <li>• Return on Ad Spend (ROAS)</li>
                      <li>• Cost per conversion</li>
                      <li>• Shopping cart abandonment recovery</li>
                      <li>• Lookalike audience performance</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">LinkedIn</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-cyan-300 mb-2">Best For:</h4>
                    <ul className="text-slate-300 text-sm space-y-1">
                      <li>• B2B lead generation</li>
                      <li>• Professional networking</li>
                      <li>• Thought leadership</li>
                      <li>• High-value service sales</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-cyan-300 mb-2">Key ROI Metrics:</h4>
                    <ul className="text-slate-300 text-sm space-y-1">
                      <li>• Lead quality and conversion rate</li>
                      <li>• Sales pipeline contribution</li>
                      <li>• Professional connection value</li>
                      <li>• Content engagement from decision-makers</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROI Calculation Formula */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-300 mb-6">Calculating Social Media ROI</h2>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-8 border border-blue-500/20 mb-6">
              <h3 className="text-xl font-semibold text-blue-300 mb-4 text-center">Basic ROI Formula</h3>
              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-cyan-300 mb-2">
                  ROI = (Revenue Generated - Investment Cost) ÷ Investment Cost × 100
                </div>
                <p className="text-slate-400 text-sm">Expressed as a percentage</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-cyan-300 mb-3">Revenue Generated Includes:</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Direct sales from social media</li>
                    <li>• Attributed revenue from assisted conversions</li>
                    <li>• Value of leads generated</li>
                    <li>• Customer lifetime value increases</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-300 mb-3">Investment Cost Includes:</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Advertising spend</li>
                    <li>• Content creation costs</li>
                    <li>• Tool and platform fees</li>
                    <li>• Staff time and resources</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-xl p-6 border border-green-500/20">
              <h3 className="text-lg font-semibold text-green-300 mb-3">Example ROI Calculation</h3>
              <p className="text-slate-300 text-sm mb-4">
                A company spends $5,000 per month on social media marketing (ads + management + tools) and generates $25,000 in attributed revenue.
              </p>
              <div className="text-center">
                <div className="text-lg font-bold text-green-300">
                  ROI = ($25,000 - $5,000) ÷ $5,000 × 100 = 400%
                </div>
                <p className="text-slate-400 text-sm mt-2">For every $1 invested, they generate $4 in return</p>
              </div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-300 mb-6">Moving Forward: Building a ROI-Focused Strategy</h2>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Measuring social media ROI effectively requires a shift in mindset from vanity metrics to business-impact metrics. By focusing on revenue generation, lead quality, and customer value, you can build social media strategies that deliver measurable business results.
            </p>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Remember that social media ROI measurement is an ongoing process. Regular analysis, testing, and optimization are essential for maximizing your return on investment and proving the value of your social media efforts to stakeholders.
            </p>
            
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-8 border border-cyan-500/30 text-center">
              <h3 className="text-2xl font-bold text-cyan-300 mb-4">Ready to Maximize Your Social Media ROI?</h3>
              <p className="text-slate-300 mb-6">
                Our social media experts can help you implement ROI-focused strategies, set up proper tracking systems, and optimize your campaigns for maximum business impact.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
              >
                <span>Get Your Social Media Audit</span>
                <TrendingUp className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Author Bio */}
          <div className="border-t border-blue-500/20 pt-8">
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">About Emily Rodriguez</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Emily is a Social Media Strategist at MegaSpace with over 6 years of experience in social media marketing and analytics. She specializes in ROI measurement and has helped dozens of businesses optimize their social media strategies for maximum business impact. Emily holds certifications from Facebook Blueprint and Google Analytics and regularly speaks at digital marketing conferences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaROIArticle;