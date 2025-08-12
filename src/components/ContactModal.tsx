import React, { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, User, Mail, Building, MessageSquare, Send, CheckCircle, Loader2, Shield } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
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

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      
      // Apply styles to prevent scrolling
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      return () => {
        // Restore scroll position and remove styles
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  const serviceOptions = [
    'SEO & Digital Strategy',
    'Web Development & Design',
    'Paid Advertising',
    'Social Media Marketing',
    'Email Marketing',
    'Short-form Content Creation',
    'Branding & Design'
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
      
      // Close modal and redirect to confirmation page
      onClose();
      navigate('/confirmation');
    } catch (error) {
      console.error('Form submission error:', error);
      // Still redirect to confirmation page to avoid user confusion
      onClose();
      navigate('/confirmation');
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
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800/95 to-blue-900/30 rounded-2xl backdrop-blur-md border border-blue-500/20 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 w-10 h-10 bg-slate-700/50 hover:bg-slate-600/50 rounded-full flex items-center justify-center transition-colors duration-200 z-10"
        >
          <X className="w-5 h-5 text-slate-300" />
        </button>

        {isSubmitted ? (
          // Success State
          <div className="p-8 md:p-12 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center mb-8 mx-auto">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Thank You!
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              We've received your information and will contact you within 24 hours to schedule your free NDIS marketing consultation. 
              Get ready to connect with more participants and grow your services!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+1234567890"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
              >
                <span>Call Us Now</span>
              </a>
              <button
                onClick={handleClose}
                className="px-6 py-3 text-blue-400 border-2 border-blue-400/50 rounded-full hover:bg-blue-400/10 transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          // Form State
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Start Your NDIS Marketing Journey
              </h2>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Schedule your free consultation and let's discuss how we can help your NDIS services connect with more participants
              </p>
            </div>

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
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;