import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Target, Users, Award, ArrowRight, CheckCircle, Star, TrendingUp, Shield } from 'lucide-react';

interface AboutProps {
  onOpenContactModal: () => void;
}

const About: React.FC<AboutProps> = ({ onOpenContactModal }) => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Driven",
      description: "Every strategy we implement is designed with one goal: delivering measurable ROI for your business."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Client-Centric",
      description: "Your success is our success. We work as an extension of your team, not just another vendor."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "We maintain the highest standards in everything we do, from strategy to execution."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Innovation",
      description: "We stay ahead of digital trends to ensure your business always has a competitive edge."
    }
  ];

  const achievements = [
    { number: "250%", label: "Average ROI Increase" },
    { number: "120+", label: "Successful Campaigns" },
    { number: "92%", label: "Client Retention Rate" },
    { number: "4+", label: "Years of Excellence" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-4">
              About MegaSpace
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We're not just another digital marketing agency. We're your strategic partners in growth, 
              committed to helping ambitious businesses reach their next level.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                MegaSpace was built to help ambitious businesses reach their next level. We believe every 
                company has the potential to soar beyond conventional limits, and we're here to make that happen.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Through innovative digital marketing strategies, cutting-edge technology, and unwavering 
                commitment to results, we transform businesses from ordinary to extraordinary.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Full-service digital marketing solutions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Data-driven strategies with proven results</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-slate-300">Dedicated team of digital experts</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl backdrop-blur-sm border border-blue-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Rocket className="w-16 h-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-300 mb-2">Reach for the Stars</h3>
                  <p className="text-slate-300">Where Digital Dreams Become Reality</p>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Expertise & Credentials
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-300 mb-4">Our Credentials</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-slate-300">Google Partner Agency</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-slate-300">Facebook Marketing Partner</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-slate-300">HubSpot Certified Agency</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-slate-300">NDIS Marketing Specialists</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">Our Journey</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                MegaSpace was founded with a mission to help businesses of all sizes achieve extraordinary growth 
                through strategic digital marketing. We recognized that many great businesses were struggling 
                to reach their full potential online.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                We built our expertise across multiple industries, from e-commerce and SaaS to healthcare and 
                NDIS providers. Our team combines technical expertise with creative strategy to deliver 
                measurable results for every client.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Today, we're proud to be a leading digital marketing agency in Australia, helping 
                businesses across all sectors connect with their audiences and achieve sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we serve our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group relative p-8 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center mb-6 mx-auto text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-blue-300">{value.title}</h3>
                  <p className="text-slate-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Achievements
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-slate-400 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Vision for Digital Marketing
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center space-y-8">
            <p className="text-xl text-slate-300 leading-relaxed">
              We envision a future where every business, regardless of size, has access to world-class 
              digital marketing strategies that drive growth and create lasting success.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              As we continue to evolve and expand our services across all industries, we remain committed to our core mission: 
              helping businesses reach for the stars and achieve extraordinary success in their markets.
            </p>
            
            <div className="pt-8">
              <button
                onClick={onOpenContactModal}
                className="group relative inline-flex items-center space-x-2 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
              >
                <span className="relative z-10">Join Our Journey</span>
                <ArrowRight className="w-5 h-5" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;