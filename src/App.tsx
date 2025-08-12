import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import StarField from './components/StarField';
import ScrollToTop from './components/ScrollToTop';
import ContactModal from './components/ContactModal';
import { useContactModal } from './hooks/useContactModal';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import AIAutomationArticle from './pages/AIAutomationArticle';
import SEOCoreWebVitalsArticle from './pages/SEOCoreWebVitalsArticle';
import SocialMediaROIArticle from './pages/SocialMediaROIArticle';
import EmailMarketingArticle from './pages/EmailMarketingArticle';
import PPCOptimizationArticle from './pages/PPCOptimizationArticle';
import ContentMarketingArticle from './pages/ContentMarketingArticle';
import CaseStudyNDISProvider from './pages/CaseStudyNDISProvider';
import CaseStudyCommunityLiving from './pages/CaseStudyCommunityLiving';
import CaseStudyNDISProviderGrowth from './pages/CaseStudyNDISProviderGrowth';
import CaseStudyCommunityLivingGrowth from './pages/CaseStudyCommunityLivingGrowth';
import CaseStudyTherapyServices from './pages/CaseStudyTherapyServices';
import Confirmation from './pages/Confirmation';

function App() {
  const { isOpen, openModal, closeModal } = useContactModal();

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
        {/* Scroll to top on route change */}
        <ScrollToTop />

        {/* Animated Background Stars */}
        <StarField />

        {/* Navigation */}
        <Navigation onOpenContactModal={openModal} />

        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/" element={<Home onOpenContactModal={openModal} />} />
            <Route path="/about" element={<About onOpenContactModal={openModal} />} />
            <Route path="/services" element={<Services onOpenContactModal={openModal} />} />
            <Route path="/case-studies" element={<CaseStudies onOpenContactModal={openModal} />} />
            <Route path="/contact" element={<Contact onOpenContactModal={openModal} />} />
            <Route path="/blog" element={<Blog onOpenContactModal={openModal} />} />
            <Route path="/faq" element={<FAQ onOpenContactModal={openModal} />} />
            <Route path="/articles/ai-automation-trends-2025" element={<AIAutomationArticle />} />
            <Route path="/articles/seo-core-web-vitals-2025" element={<SEOCoreWebVitalsArticle />} />
            <Route path="/articles/social-media-roi-measurement" element={<SocialMediaROIArticle />} />
            <Route path="/articles/email-marketing-automation-sequences" element={<EmailMarketingArticle />} />
            <Route path="/articles/ppc-optimization-advanced-strategies" element={<PPCOptimizationArticle />} />
            <Route path="/articles/content-marketing-strategy-business-results" element={<ContentMarketingArticle />} />
            <Route path="/case-studies/ndis-provider" element={<CaseStudyNDISProvider />} />
            <Route path="/case-studies/community-living" element={<CaseStudyCommunityLiving />} />
            <Route path="/case-studies/ndis-provider-growth" element={<CaseStudyNDISProviderGrowth />} />
            <Route path="/case-studies/community-living-growth" element={<CaseStudyCommunityLivingGrowth />} />
            <Route path="/case-studies/therapy-services-expansion" element={<CaseStudyTherapyServices />} />
            <Route path="/case-studies/disability-accommodation-growth" element={<CaseStudyNDISProvider />} />
            <Route path="/case-studies/day-program-growth" element={<CaseStudyCommunityLiving />} />
            <Route path="/case-studies/assistive-technology-connections" element={<CaseStudyTherapyServices />} />
            <Route path="/confirmation" element={<Confirmation />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Contact Modal */}
        <ContactModal isOpen={isOpen} onClose={closeModal} />
      </div>
    </Router>
  );
}

export default App;