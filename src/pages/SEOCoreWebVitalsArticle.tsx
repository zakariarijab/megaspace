import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Share2, TrendingUp, Zap, Target, Shield, CheckCircle, AlertTriangle } from 'lucide-react';

const SEOCoreWebVitalsArticle = () => {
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
                <span>January 12, 2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>6 min read</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Michael Chen</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
              SEO in 2025: Core Web Vitals and User Experience Optimization
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              Learn the latest SEO strategies that focus on user experience, Core Web Vitals, and how to rank higher in search results with Google's evolving algorithm.
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full hover:bg-blue-600/30 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              <span>Share Article</span>
            </button>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-cyan-300 text-sm rounded-full border border-cyan-500/30">
              SEO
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
              src="https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="SEO and Core Web Vitals" 
              className="w-full h-64 object-cover rounded-2xl mb-8"
            />
            
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Search Engine Optimization has evolved dramatically over the past few years, with Google's algorithm updates placing unprecedented emphasis on user experience metrics. As we navigate through 2025, Core Web Vitals have become not just ranking factors, but essential components of a successful digital strategy.
            </p>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              For businesses looking to maintain and improve their search rankings, understanding and optimizing for Core Web Vitals is no longer optional—it's critical for survival in an increasingly competitive digital landscape.
            </p>
          </div>

          {/* Section 1 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Understanding Core Web Vitals in 2025</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Core Web Vitals consist of three key metrics that Google uses to measure user experience: Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS). In 2025, these metrics have become even more sophisticated and demanding.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">Largest Contentful Paint (LCP)</h3>
                <div className="text-2xl font-bold text-cyan-300 mb-2">≤ 2.5s</div>
                <p className="text-slate-300 text-sm">Measures loading performance. The largest content element should render within 2.5 seconds.</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">First Input Delay (FID)</h3>
                <div className="text-2xl font-bold text-cyan-300 mb-2">≤ 100ms</div>
                <p className="text-slate-300 text-sm">Measures interactivity. Pages should respond to user input within 100 milliseconds.</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">Cumulative Layout Shift (CLS)</h3>
                <div className="text-2xl font-bold text-cyan-300 mb-2">≤ 0.1</div>
                <p className="text-slate-300 text-sm">Measures visual stability. Unexpected layout shifts should be minimal.</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-6 border border-cyan-500/30 mb-6">
              <h3 className="text-lg font-semibold text-cyan-300 mb-3">⚠️ 2025 Update: Interaction to Next Paint (INP)</h3>
              <p className="text-slate-300 text-sm">
                Google has introduced INP as a replacement for FID, measuring the latency of all interactions throughout the page lifecycle. This provides a more comprehensive view of page responsiveness.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-300">Technical Optimization Strategies</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Optimizing for Core Web Vitals requires a multi-faceted approach that addresses both technical infrastructure and content delivery. Here are the most effective strategies for 2025:
            </p>
            
            <div className="space-y-6 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Image Optimization and Next-Gen Formats</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>WebP and AVIF formats:</strong> Use next-generation image formats that provide 25-50% better compression than JPEG</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Responsive images:</strong> Implement srcset and sizes attributes to serve appropriate image sizes</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Lazy loading:</strong> Use native lazy loading for images below the fold</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Critical Resource Optimization</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Critical CSS inlining:</strong> Inline above-the-fold CSS to eliminate render-blocking resources</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>JavaScript optimization:</strong> Use code splitting and dynamic imports to reduce initial bundle size</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Resource hints:</strong> Implement preload, prefetch, and preconnect for critical resources</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-300 mb-6">The Future of SEO: Beyond 2025</h2>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              As we look beyond 2025, it's clear that the trend toward user experience optimization will only intensify. Google's algorithm updates consistently prioritize sites that provide exceptional user experiences, and Core Web Vitals are just the beginning.
            </p>
            
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 rounded-xl p-8 border border-cyan-500/30 text-center">
              <h3 className="text-2xl font-bold text-cyan-300 mb-4">Need Help Optimizing Your Core Web Vitals?</h3>
              <p className="text-slate-300 mb-6">
                Our SEO experts can audit your website, identify performance bottlenecks, and implement optimization strategies that improve both your search rankings and user experience.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
              >
                <span>Get Your SEO Audit</span>
                <TrendingUp className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOCoreWebVitalsArticle;