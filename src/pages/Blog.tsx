import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Calendar, User, ArrowRight, Clock, Tag, CheckCircle } from 'lucide-react';
interface BlogProps {
  onOpenContactModal: () => void;
}

const Blog: React.FC<BlogProps> = ({ onOpenContactModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email
    if (!newsletterEmail.trim()) {
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Send to Make.com webhook
      await fetch("https://hook.eu2.make.com/cl5kr5cvunl7avxpv8g9tk9kjfspyvf3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail })
      });

      setIsSubscribed(true);
      setNewsletterEmail('');
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      // Show success to avoid user confusion
      setIsSubscribed(true);
      setNewsletterEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const blogPosts = [
    {
      id: 1,
      slug: "ai-automation-trends-2025",
      title: "The Future of Digital Marketing: AI and Automation Trends for 2025",
      excerpt: "Discover how artificial intelligence and automation are reshaping digital marketing strategies and what it means for your business growth.",
      author: "Sarah Johnson",
      date: "January 15, 2025",
      readTime: "8 min read",
      category: "Digital Strategy",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: true
    },
    {
      id: 2,
      slug: "seo-core-web-vitals-2025",
      title: "SEO in 2025: Core Web Vitals and User Experience Optimization",
      excerpt: "Learn the latest SEO strategies that focus on user experience, Core Web Vitals, and how to rank higher in search results.",
      author: "Michael Chen",
      date: "January 12, 2025",
      readTime: "6 min read",
      category: "SEO",
      image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: false
    },
    {
      id: 3,
      slug: "social-media-roi-measurement",
      title: "Social Media ROI: Measuring Success Beyond Vanity Metrics",
      excerpt: "Stop focusing on likes and followers. Here's how to measure real ROI from your social media marketing efforts.",
      author: "Emily Rodriguez",
      date: "January 10, 2025",
      readTime: "7 min read",
      category: "Social Media",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: false
    },
    {
      id: 4,
      slug: "email-marketing-automation-sequences",
      title: "Email Marketing Automation: Building Sequences That Convert",
      excerpt: "Master the art of email automation with proven sequences that nurture leads and drive consistent revenue growth.",
      author: "David Park",
      date: "January 8, 2025",
      readTime: "9 min read",
      category: "Email Marketing",
      image: "https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: false
    },
    {
      id: 5,
      slug: "ppc-optimization-advanced-strategies",
      title: "PPC Optimization: Advanced Strategies for Maximum ROI",
      excerpt: "Take your paid advertising to the next level with advanced optimization techniques that maximize your return on ad spend.",
      author: "Lisa Thompson",
      date: "January 5, 2025",
      readTime: "10 min read",
      category: "Paid Advertising",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: false
    },
    {
      id: 6,
      slug: "content-marketing-strategy-business-results",
      title: "Content Marketing Strategy: Creating Content That Drives Business Results",
      excerpt: "Build a content marketing strategy that not only engages your audience but also drives measurable business outcomes.",
      author: "James Wilson",
      date: "January 3, 2025",
      readTime: "8 min read",
      category: "Content Marketing",
      image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: false
    }
  ];

  const categories = [
    "All Posts",
    "Digital Strategy",
    "SEO",
    "Social Media",
    "Email Marketing",
    "Paid Advertising",
    "Content Marketing"
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-6 pt-2">
            MegaSpace Blog
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Stay ahead of the digital marketing curve with insights, strategies, and trends 
            from our team of experts. Discover actionable tips to grow your business.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="relative py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Featured Article
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-80 object-cover rounded-2xl"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded-full">
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-sm text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Tag className="w-4 h-4" />
                    <span>{featuredPost.category}</span>
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold text-blue-300 leading-tight">
                  {featuredPost.title}
                </h3>
                
                <p className="text-lg text-slate-300 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-400" />
                  <span className="text-slate-300">By {featuredPost.author}</span>
                </div>
                
                <button 
                  onClick={() => window.open('/articles/ai-automation-trends-2025')}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories Filter */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  index === 0 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' 
                    : 'bg-slate-800/50 text-slate-300 hover:bg-blue-500/20 hover:text-blue-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.id} className="group bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 overflow-hidden hover:transform hover:scale-105">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-xs text-slate-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-blue-300 mb-3 leading-tight group-hover:text-blue-200 transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-blue-400" />
                      <span className="text-slate-400 text-sm">{post.author}</span>
                    </div>
                    
                    <Link 
                      to={`/articles/${post.slug}`}
                      className="inline-flex items-center space-x-1 text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors duration-200"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Stay Connected with Marketing Insights
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Get the latest digital marketing insights, growth strategies, and industry trends delivered 
            straight to your inbox. Join hundreds of businesses who trust MegaSpace.
          </p>
          
          {isSubscribed ? (
            <div className="max-w-md mx-auto text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">Successfully Subscribed!</h3>
              <p className="text-slate-300 mb-4">
                Thank you for subscribing to our newsletter. You'll receive the latest digital marketing insights and strategies.
              </p>
              <button
                onClick={() => setIsSubscribed(false)}
                className="text-blue-400 hover:text-blue-300 underline"
              >
                Subscribe another email
              </button>
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 bg-slate-800/50 border border-blue-500/20 rounded-full focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                />
                <button 
                  type="submit"
                  disabled={isSubmitting || !newsletterEmail.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
              <p className="text-slate-400 text-sm mt-4">
                No spam, unsubscribe at any time.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;