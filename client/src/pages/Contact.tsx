import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Mail, MessageCircle, HelpCircle, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    newsletter: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      description: 'Thank you for your message! We\'ll get back to you within 24 hours.',
      variant: 'success',
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      newsletter: false
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <>
      <title>Contact NexusRank Pro - AI SEO Tools Support | Get Help Today</title>
      <meta name="description" content="Get in touch with NexusRank Pro team. We're here to help with your AI-powered SEO and content creation needs. Technical support, billing, and general inquiries." />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Contact <span className="highlight">Us</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                We're here to help you make the most of our AI-powered tools
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Have questions about our AI tools, need technical support, or want to learn more about Pro features? 
                  We're here to help you succeed with your content creation goals.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      title: 'Email Support',
                      detail: 'support@nexusrankpro.com',
                      description: 'Response within 24 hours'
                    },
                    {
                      icon: MessageCircle,
                      title: 'Live Chat',
                      detail: 'Available on our platform',
                      description: 'Mon-Fri 9 AM - 6 PM EST'
                    },
                    {
                      icon: HelpCircle,
                      title: 'Help Center',
                      detail: 'Comprehensive guides and FAQs',
                      description: 'Available 24/7'
                    }
                  ].map((method, index) => {
                    const Icon = method.icon;
                    return (
                      <div key={index} className="flex gap-4 p-6 bg-gray-900 rounded-xl border border-gray-700">
                        <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">{method.title}</h3>
                          <p className="text-cyan-400 mb-1">{method.detail}</p>
                          <p className="text-gray-400 text-sm">{method.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Support Hours */}
                <div className="mt-8 p-6 bg-gray-900 rounded-xl border border-gray-700">
                  <h3 className="text-lg font-bold text-white mb-4">Support Hours</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Monday - Friday</span>
                      <span className="text-cyan-400">9:00 AM - 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Saturday</span>
                      <span className="text-cyan-400">10:00 AM - 4:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Sunday</span>
                      <span className="text-cyan-400">Email support only</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-gray-900 rounded-xl border border-gray-700 p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-white font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      data-testid="contact-name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-white font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      data-testid="contact-email"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-white font-semibold mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      data-testid="contact-subject"
                    >
                      <option value="">Select a topic</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="billing">Billing & Pro Account</option>
                      <option value="feature-request">Feature Request</option>
                      <option value="bug-report">Bug Report</option>
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe your question or issue in detail..."
                      required
                      className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
                      data-testid="contact-message"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleChange}
                      className="w-4 h-4 text-cyan-400 bg-gray-800 border-gray-600 rounded focus:ring-cyan-400"
                      data-testid="contact-newsletter"
                    />
                    <label htmlFor="newsletter" className="text-gray-300">
                      Subscribe to our newsletter for AI writing tips and product updates
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-3d bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold py-3 px-6 rounded-lg hover:from-cyan-300 hover:to-purple-400 transition-all flex items-center justify-center gap-2"
                    data-testid="contact-submit"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* FAQ Section */}
            <section className="mt-20">
              <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    question: 'How do I upgrade to Pro?',
                    answer: 'You can upgrade to Pro by clicking on any tool when you\'ve reached your free limit. Use the demo credentials (prouser606 / tUChSUZ7drfMkYm) to test Pro features.'
                  },
                  {
                    question: 'Is my content stored on your servers?',
                    answer: 'No, we prioritize your privacy. Your content is processed in real-time and immediately discarded after generating results. We never store or retain your text.'
                  },
                  {
                    question: 'How accurate is the AI Detector?',
                    answer: 'Our AI Detector uses advanced algorithms to analyze text patterns and provides probability scores with detailed explanations. While highly accurate, it should be used as a guidance tool.'
                  },
                  {
                    question: 'Can I use the tools for commercial purposes?',
                    answer: 'Yes, all content generated by our tools can be used for commercial purposes. You retain full ownership and rights to the generated content.'
                  },
                  {
                    question: 'What\'s the difference between free and Pro?',
                    answer: 'Free users get 1 use per tool to test our quality. Pro users get unlimited access to all tools, priority processing, and premium support.'
                  },
                  {
                    question: 'Which AI model do you use?',
                    answer: 'We use advanced AI language models, ensuring high-quality, human-like content generation across all our tools.'
                  }
                ].map((faq, index) => (
                  <div key={index} className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}