import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp, Send, MessageCircle, Clock, CheckCircle, ArrowRight } from 'lucide-react';

interface FAQProps {
  onOpenContactModal: () => void;
}

interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
}

const FAQ: React.FC<FAQProps> = ({ onOpenContactModal }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [submitForm, setSubmitForm] = useState({
    name: '',
    email: '',
    question: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const faqData: FAQItem[] = [
    {
      id: 1,
      category: 'General Services',
      question: 'What digital marketing services does MegaSpace offer?',
      answer: 'MegaSpace provides comprehensive digital marketing solutions including SEO & digital strategy, web development & design, paid advertising (PPC), social media marketing, email marketing, content creation, branding & design, conversion rate optimization, and specialized NDIS marketing. We tailor our services to meet your specific business goals and industry requirements.',
      keywords: ['services', 'digital marketing', 'SEO', 'web development', 'PPC', 'social media', 'email marketing', 'branding']
    },
    {
      id: 2,
      category: 'Pricing & Packages',
      question: 'How much do your digital marketing services cost?',
      answer: 'Our pricing varies based on your specific needs, business size, and chosen services. We offer flexible packages starting from $1,500/month for small businesses up to enterprise-level solutions. Every client receives a custom quote after our free consultation where we assess your goals and requirements. We believe in transparent pricing with no hidden fees.',
      keywords: ['pricing', 'cost', 'packages', 'budget', 'consultation', 'quote']
    },
    {
      id: 3,
      category: 'Results & Timeline',
      question: 'How quickly can I expect to see results from digital marketing?',
      answer: 'Results vary by service type and industry. PPC campaigns can show immediate traffic within 24-48 hours, while SEO typically takes 3-6 months for significant organic growth. Social media engagement improvements are usually visible within 2-4 weeks. We provide monthly reports tracking your progress and adjust strategies based on performance data.',
      keywords: ['results', 'timeline', 'SEO', 'PPC', 'social media', 'reports', 'performance']
    },
    {
      id: 4,
      category: 'NDIS Marketing',
      question: 'Do you have experience with NDIS provider marketing?',
      answer: 'Yes! We specialize in NDIS marketing and have helped 85+ disability service providers grow their participant connections. We understand NDIS compliance requirements, accessibility standards (WCAG 2.1 AA), and the unique challenges of marketing disability services. Our NDIS-focused strategies have achieved an average 300% increase in participant inquiries.',
      keywords: ['NDIS', 'disability services', 'participants', 'compliance', 'accessibility', 'WCAG']
    },
    {
      id: 5,
      category: 'SEO Services',
      question: 'What does your SEO service include?',
      answer: 'Our SEO service includes comprehensive keyword research, technical SEO audits, on-page optimization, content strategy, local SEO (for location-based businesses), link building, and monthly performance reporting. We focus on sustainable, white-hat techniques that improve your search rankings and drive qualified organic traffic to your website.',
      keywords: ['SEO', 'keyword research', 'technical SEO', 'local SEO', 'link building', 'organic traffic']
    },
    {
      id: 6,
      category: 'Web Development',
      question: 'Do you build websites from scratch or use templates?',
      answer: 'We create custom websites tailored to your brand and business needs. While we may use frameworks for efficiency, every website is uniquely designed and developed. Our sites are mobile-responsive, fast-loading, SEO-optimized, and include easy-to-use content management systems. We also ensure accessibility compliance, especially important for NDIS providers.',
      keywords: ['web development', 'custom websites', 'responsive', 'CMS', 'accessibility', 'mobile']
    },
    {
      id: 7,
      category: 'Contracts & Guarantees',
      question: 'Do you require long-term contracts?',
      answer: 'We offer both month-to-month and contract options. While we recommend 6-12 month commitments for best results (especially for SEO), we understand business flexibility needs. All our services come with a 30-day satisfaction guarantee. If you\'re not completely satisfied in the first month, we\'ll refund your investment.',
      keywords: ['contracts', 'guarantee', 'month-to-month', 'satisfaction', 'refund', 'commitment']
    },
    {
      id: 8,
      category: 'Reporting & Communication',
      question: 'How often will I receive reports and updates?',
      answer: 'You\'ll receive detailed monthly reports showing key performance metrics, campaign results, and ROI analysis. We also provide 24-hour response times for all inquiries and schedule regular strategy calls. Our client portal gives you real-time access to campaign data, and we\'re always available for questions or concerns.',
      keywords: ['reports', 'communication', 'monthly', 'ROI', 'response time', 'client portal']
    },
    {
      id: 9,
      category: 'Industry Experience',
      question: 'What industries do you work with?',
      answer: 'We work with businesses across all industries including e-commerce, SaaS, healthcare, professional services, manufacturing, food & beverage, and disability services (NDIS). Our strategies are adaptable to any industry, and we take time to understand your specific market, competitors, and customer behavior patterns.',
      keywords: ['industries', 'e-commerce', 'SaaS', 'healthcare', 'professional services', 'manufacturing', 'NDIS']
    },
    {
      id: 10,
      category: 'Getting Started',
      question: 'What happens during the free consultation?',
      answer: 'Our free consultation includes a comprehensive analysis of your current digital presence, competitor research, identification of growth opportunities, and a custom strategy recommendation. We\'ll discuss your goals, budget, and timeline. There\'s no obligation, and you\'ll receive actionable insights regardless of whether you choose to work with us.',
      keywords: ['consultation', 'free', 'analysis', 'strategy', 'goals', 'no obligation']
    },
    {
      id: 11,
      category: 'Social Media',
      question: 'Which social media platforms do you manage?',
      answer: 'We manage all major social media platforms including Facebook, Instagram, LinkedIn, TikTok, Twitter, and YouTube. Platform selection depends on your target audience and business goals. For NDIS providers, we often focus on Facebook and LinkedIn for community engagement and professional networking.',
      keywords: ['social media', 'Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'platforms', 'community']
    },
    {
      id: 12,
      category: 'PPC Advertising',
      question: 'How do you manage PPC advertising budgets?',
      answer: 'We optimize PPC budgets through continuous monitoring, A/B testing, and data-driven adjustments. We start with your specified budget and focus on maximizing ROI through strategic keyword bidding, audience targeting, and ad optimization. You maintain full budget control, and we provide transparent reporting on every dollar spent.',
      keywords: ['PPC', 'advertising', 'budget', 'ROI', 'Google Ads', 'bidding', 'optimization']
    },
    {
      id: 13,
      category: 'Content Creation',
      question: 'Do you create content for our business?',
      answer: 'Yes! We create various types of content including blog posts, social media content, email campaigns, website copy, video scripts, and marketing materials. All content is tailored to your brand voice and optimized for your target audience. For NDIS providers, we ensure all content meets accessibility and compliance requirements.',
      keywords: ['content creation', 'blog posts', 'social media content', 'email campaigns', 'brand voice', 'accessibility']
    },
    {
      id: 14,
      category: 'Technical Support',
      question: 'What kind of technical support do you provide?',
      answer: 'We provide comprehensive technical support including website maintenance, security updates, performance optimization, and troubleshooting. Our team monitors your digital assets 24/7 and provides immediate support for any technical issues. We also offer training for your team on content management and basic digital marketing tasks.',
      keywords: ['technical support', 'website maintenance', 'security', 'performance', 'monitoring', 'training']
    },
    {
      id: 15,
      category: 'Success Measurement',
      question: 'How do you measure the success of digital marketing campaigns?',
      answer: 'We track key performance indicators (KPIs) relevant to your goals including website traffic, conversion rates, lead generation, ROI, search rankings, social engagement, and customer acquisition cost. Our monthly reports include detailed analytics, insights, and recommendations for continuous improvement. Success metrics are defined collaboratively during our initial strategy session.',
      keywords: ['success measurement', 'KPIs', 'analytics', 'ROI', 'conversion rates', 'lead generation', 'traffic']
    }
  ];

  const categories = ['All', ...Array.from(new Set(faqData.map(item => item.category)))];

  const filteredFAQs = faqData.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the question to your backend
    console.log('Question submitted:', submitForm);
    setIsSubmitted(true);
    setSubmitForm({ name: '', email: '', question: '' });
  };

  // SEO structured data for FAQ
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="pt-20">
      {/* Breadcrumb Navigation */}
      <nav className="bg-slate-800/50 py-4 px-4" aria-label="Breadcrumb">
        <div className="max-w-6xl mx-auto">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-400 hover:text-blue-300">Home</a></li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-300" aria-current="page">FAQ</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-4">
            Frequently Asked Questions
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Find answers to common questions about our digital marketing services, processes, and how we can help grow your business.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="relative py-12 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                aria-label="Search FAQ questions"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-4 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white backdrop-blur-sm transition-all duration-300"
                aria-label="Filter by category"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-slate-800">
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-slate-400">
              Showing {filteredFAQs.length} of {faqData.length} questions
              {searchTerm && ` for "${searchTerm}"`}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No questions found</h3>
              <p className="text-slate-400 mb-6">Try adjusting your search terms or category filter.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((item) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20 overflow-hidden transition-all duration-300 hover:border-blue-400/40"
                >
                  <button
                    onClick={() => toggleExpanded(item.id)}
                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-blue-500/10 transition-colors duration-200"
                    aria-expanded={expandedItems.includes(item.id)}
                    aria-controls={`faq-answer-${item.id}`}
                  >
                    <div className="flex-1">
                      <div className="text-xs text-blue-400 mb-2 font-medium">{item.category}</div>
                      <h3 className="text-lg font-semibold text-blue-300 pr-4">{item.question}</h3>
                    </div>
                    <div className="flex-shrink-0">
                      {expandedItems.includes(item.id) ? (
                        <ChevronUp className="w-5 h-5 text-blue-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-blue-400" />
                      )}
                    </div>
                  </button>
                  
                  <div
                    id={`faq-answer-${item.id}`}
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      expandedItems.includes(item.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6">
                      <div className="border-t border-blue-500/20 pt-4">
                        <p className="text-slate-300 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Submit Question Form */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Can't Find Your Answer?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300">
              Submit your question and our team will get back to you within 24 hours.
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-400 mb-4">Question Submitted!</h3>
              <p className="text-slate-300 mb-6">
                Thank you for your question. Our team will review it and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
              >
                Submit Another Question
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 p-8">
              <form onSubmit={handleSubmitQuestion} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-blue-300 font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={submitForm.name}
                      onChange={(e) => setSubmitForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-blue-300 font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={submitForm.email}
                      onChange={(e) => setSubmitForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                      placeholder="your.email@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="question" className="block text-blue-300 font-medium mb-2">
                    Your Question *
                  </label>
                  <textarea
                    id="question"
                    rows={5}
                    required
                    value={submitForm.question}
                    onChange={(e) => setSubmitForm(prev => ({ ...prev, question: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 resize-none"
                    placeholder="What would you like to know about our digital marketing services?"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-slate-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>We respond within 24 hours</span>
                  </div>
                  
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 hover:scale-105"
                  >
                    <Send className="w-5 h-5" />
                    <span>Submit Question</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Still have questions? Book a free consultation and let's discuss how we can help grow your business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOpenContactModal}
              className="group relative px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
            
            <a
              href="tel:+1234567890"
              className="px-8 py-4 text-lg font-semibold text-blue-400 border-2 border-blue-400/50 rounded-full hover:bg-blue-400/10 transition-all duration-300 hover:scale-105"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;