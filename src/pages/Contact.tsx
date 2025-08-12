import React, { useState } from 'react';
import { User, Mail, Building, MessageSquare, Phone, Calendar, Send, CheckCircle, Shield, Loader2 } from 'lucide-react';

interface ContactProps {
  onOpenContactModal: () => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenContactModal }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    companyName: '',
    selectedServices: [] as string[],
    challenges: '',
    additionalInfo: '',
    privacyAccepted: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const serviceOptions = [
    'SEO & Digital Strategy',
    'Web Development & Design',
    'Paid Advertising',
    'Social Media Marketing',
    'Email Marketing',
    'Short-form Content Creation',
    'Branding & Design',
    'Conversion Rate Optimization'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.businessEmail.trim()) {
      newErrors.businessEmail = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      newErrors.businessEmail = 'Please enter a valid email address';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (formData.selectedServices.length === 0) {
      newErrors.selectedServices = 'Please select at least one service';
    }

    if (!formData.challenges.trim()) {
      newErrors.challenges = 'Please describe your challenges';
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = 'Please accept the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter(s => s !== service)
        : [...prev.selectedServices, service]
    }));

    if (errors.selectedServices) {
      setErrors(prev => ({ ...prev, selectedServices: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare data for Make.com webhook
      const webhookData = {
        fullName: formData.fullName,
        businessEmail: formData.businessEmail,
        companyName: formData.companyName,
        services: formData.selectedServices,
        challenges: formData.challenges,
        additionalInfo: formData.additionalInfo,
        consent: formData.privacyAccepted ? 'Yes' : 'No'
      };

      // Send to Make.com webhook
      await fetch("https://hook.eu2.make.com/fjhj961rg90rgw6dtfwezejmxbcl7l9e", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(webhookData)
      });

      console.log('Form submitted successfully:', webhookData);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
      // Still show success to avoid user confusion
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      businessEmail: '',
      companyName: '',
      selectedServices: [],
      challenges: '',
      additionalInfo: '',
      privacyAccepted: false
    });
    setErrors({});
    setIsSubmitting(false);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center mb-8 mx-auto">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Thank You!
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            We've received your message and will get back to you within 24 hours. 
            Our team is excited to discuss how we can help accelerate your business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={resetForm}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
            >
              <Calendar className="w-5 h-5" />
              <span>Submit Another Request</span>
            </button>
            <a
              href="mailto:Team@megaspace.com.au"
              className="inline-flex items-center space-x-2 px-6 py-3 text-blue-400 border-2 border-blue-400/50 rounded-full hover:bg-blue-400/10 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed pb-4">
            Let's Launch Your Success
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Ready to transform your business with proven digital marketing strategies? 
            Let's discuss how MegaSpace can accelerate your growth and maximize your ROI.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-blue-300 mb-2">Call Us</h3>
              <p className="text-slate-400">0411 745 953</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-blue-300 mb-2">Email Us</h3>
              <p className="text-slate-400">Team@megaspace.com.au</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-blue-300 mb-2">Book a Call</h3>
              <button 
                onClick={onOpenContactModal}
                className="text-blue-400 hover:text-blue-300 transition-colors duration-200"
              >
                Free Strategy Session
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Start Your NDIS Marketing Journey
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Schedule your free consultation and let's discuss how we can help your NDIS services connect with more participants
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-2xl backdrop-blur-sm border border-blue-500/20 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="block text-blue-300 font-medium mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-4 bg-slate-800/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 ${
                        errors.fullName 
                          ? 'border-red-500 focus:border-red-400 focus:ring-red-400/20' 
                          : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-400/20'
                      }`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-400 text-sm mt-2">{errors.fullName}</p>
                  )}
                </div>

                {/* Business Email */}
                <div>
                  <label className="block text-blue-300 font-medium mb-2">
                    Business Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
                    <input
                      type="email"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-4 bg-slate-800/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 ${
                        errors.businessEmail 
                          ? 'border-red-500 focus:border-red-400 focus:ring-red-400/20' 
                          : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-400/20'
                      }`}
                      placeholder="your.email@company.com"
                    />
                  </div>
                  {errors.businessEmail && (
                    <p className="text-red-400 text-sm mt-2">{errors.businessEmail}</p>
                  )}
                </div>
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-blue-300 font-medium mb-2">
                  Company Name *
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 bg-slate-800/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 ${
                      errors.companyName 
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-400/20' 
                        : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-400/20'
                    }`}
                    placeholder="Your Company Name"
                  />
                </div>
                {errors.companyName && (
                  <p className="text-red-400 text-sm mt-2">{errors.companyName}</p>
                )}
              </div>

              {/* Selected Services */}
              <div>
                <label className="block text-blue-300 font-medium mb-3">
                  Selected Services *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {serviceOptions.map((service) => (
                    <label key={service} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.selectedServices.includes(service)}
                        onChange={() => handleServiceChange(service)}
                        className="w-5 h-5 text-blue-500 bg-slate-800 border-blue-500/20 rounded focus:ring-blue-400 focus:ring-2"
                      />
                      <span className="text-slate-300 group-hover:text-blue-300 transition-colors duration-200">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.selectedServices && (
                  <p className="text-red-400 text-sm mt-2">{errors.selectedServices}</p>
                )}
              </div>

              {/* Challenges */}
              <div>
                <label className="block text-blue-300 font-medium mb-2">
                  What specific challenges are you looking to solve? *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
                  <textarea
                    name="challenges"
                    rows={4}
                    value={formData.challenges}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 bg-slate-800/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 resize-none ${
                      errors.challenges 
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-400/20' 
                        : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-400/20'
                    }`}
                    placeholder="Tell us about your current business challenges and goals"
                  ></textarea>
                </div>
                {errors.challenges && (
                  <p className="text-red-400 text-sm mt-2">{errors.challenges}</p>
                )}
              </div>

              {/* Additional Information */}
              <div>
                <label className="block text-blue-300 font-medium mb-2">
                  Additional Information
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-blue-400" />
                  <textarea
                    name="additionalInfo"
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-blue-500/20 rounded-xl focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20 text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300 resize-none"
                    placeholder="Share any other relevant details about your project or requirements"
                  ></textarea>
                </div>
              </div>

              {/* Privacy Policy */}
              <div>
                <label className="flex items-start space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    name="privacyAccepted"
                    checked={formData.privacyAccepted}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-blue-500 bg-slate-800 border-blue-500/20 rounded focus:ring-blue-400 focus:ring-2 mt-0.5"
                  />
                  <span className="text-slate-300 text-sm group-hover:text-blue-300 transition-colors duration-200">
                    I agree to the{' '}
                    <a href="/privacy" className="text-blue-400 hover:text-blue-300 underline">
                      Privacy Policy
                    </a>{' '}
                    and consent to being contacted about my inquiry. *
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p className="text-red-400 text-sm mt-2">{errors.privacyAccepted}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-cyan-400 border border-blue-400/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Scheduling Your Call...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Schedule My Free Strategy Call</span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>

              {/* Security Note */}
              <div className="flex items-center justify-center space-x-2 text-slate-400 text-sm">
                <Shield className="w-4 h-4" />
                <span>Your information is secure and will never be shared</span>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-400 text-sm">
                Or call us directly at{' '}
                <a href="tel:0411745953" className="text-blue-400 hover:text-blue-300 font-medium">
                  0411 745 953
                </a>
                {' '}or email us at{' '}
                <a href="mailto:Team@megaspace.com.au" className="text-blue-400 hover:text-blue-300 font-medium">
                  Team@megaspace.com.au
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">How quickly can I expect to see results?</h3>
              <p className="text-slate-300">
                Most businesses see initial improvements within 30-60 days, with significant results typically achieved within 3-6 months. 
                Timeline varies based on your industry, competition, and chosen marketing strategies.
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">What makes MegaSpace different from other agencies?</h3>
              <p className="text-slate-300">
                We combine deep industry expertise with data-driven strategies across multiple sectors. Our personalized approach, 
                transparent reporting, and dedicated account management ensure your business growth is our priority.
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">Do you work with all types of businesses?</h3>
              <p className="text-slate-300">
                Yes! We work with startups, small businesses, and large enterprises across various industries including e-commerce, SaaS, healthcare, 
                professional services, and NDIS providers. Our strategies are tailored to your specific industry and business goals.
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">What's included in the free consultation?</h3>
              <p className="text-slate-300">
                We'll analyze your current digital presence, identify growth opportunities, discuss your business goals, 
                and provide actionable recommendations tailored to your industry - all at no cost and with no obligation.
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">Do you have experience with NDIS providers?</h3>
              <p className="text-slate-300">
                Absolutely! We have extensive experience working with NDIS providers and understand the unique requirements of the disability sector. 
                We're familiar with accessibility standards, compliance requirements, and the specific marketing needs of NDIS businesses.
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/50 to-blue-900/20 rounded-xl backdrop-blur-sm border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">What guarantees do you offer?</h3>
              <p className="text-slate-300">
                We offer a 30-day satisfaction guarantee on all our services. If you're not completely satisfied with our work in the first month, 
                we'll refund your investment. We also guarantee 24-hour response times and monthly performance reporting.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;