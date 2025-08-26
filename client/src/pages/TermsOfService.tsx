import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export function TermsOfService() {
  return (
    <>
      <title>Terms of Service - NexusRank Pro | AI SEO Tools Terms & Conditions</title>
      <meta name="description" content="Terms of Service for NexusRank Pro. Learn about the terms and conditions for using our AI-powered SEO tools, acceptable use policy, and user rights." />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Terms of <span className="highlight">Service</span>
              </h1>
              <p className="text-lg text-gray-400">
                Last updated: August 26, 2025
              </p>
            </div>

            <div className="space-y-12">
              {/* Agreement */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Agreement to Terms</h2>
                <p className="text-gray-300 leading-relaxed">
                  By accessing and using NexusRank Pro ("Service"), you accept and agree to be bound by the 
                  terms and provision of this agreement. If you do not agree to abide by the above, please 
                  do not use this service.
                </p>
              </section>

              {/* Description */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Description of Service</h2>
                <p className="text-gray-300 mb-4">
                  NexusRank Pro provides AI-powered content creation and SEO tools including:
                </p>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <ul className="space-y-2 text-gray-300">
                    <li>• AI SEO Writer for creating optimized articles</li>
                    <li>• AI Humanizer for making content sound natural</li>
                    <li>• AI Detector for identifying AI-generated content</li>
                    <li>• Paraphrasing Tool for content rewriting</li>
                    <li>• Grammar Checker for error correction</li>
                    <li>• Text Improver for content enhancement</li>
                  </ul>
                </div>
              </section>

              {/* User Accounts */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">User Accounts and Registration</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Free Users</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• No registration required for basic usage</li>
                      <li>• Limited to 1 use per tool</li>
                      <li>• Usage tracked locally in browser storage</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Pro Users</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Access through provided demo credentials</li>
                      <li>• Unlimited usage of all tools</li>
                      <li>• Priority processing and support</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Acceptable Use */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Acceptable Use Policy</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-green-900/20 border border-green-700 rounded-xl">
                    <h3 className="text-xl font-bold text-green-400 mb-4">Permitted Uses</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Creating original content for personal or commercial use</li>
                      <li>• Improving and editing existing content</li>
                      <li>• Analyzing content for AI detection</li>
                      <li>• Educational and research purposes</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-red-900/20 border border-red-700 rounded-xl">
                    <h3 className="text-xl font-bold text-red-400 mb-4">Prohibited Uses</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Creating harmful, illegal, or inappropriate content</li>
                      <li>• Violating intellectual property rights</li>
                      <li>• Attempting to reverse engineer or bypass service limits</li>
                      <li>• Creating spam, malware, or phishing content</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Content and IP */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Content and Intellectual Property</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Your Content</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• You retain full ownership of content you create using our tools</li>
                      <li>• You are responsible for ensuring your content complies with applicable laws</li>
                      <li>• You grant us permission to process your content through AI services</li>
                      <li>• We do not store or retain your content after processing</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Our Intellectual Property</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• The Service, including software, design, and algorithms, is our property</li>
                      <li>• You may not copy, modify, or distribute our intellectual property</li>
                      <li>• Trademarks and logos are protected and may not be used without permission</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Service Availability */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Service Availability and Modifications</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Service Availability</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• We strive for 99.9% uptime but cannot guarantee continuous availability</li>
                      <li>• Scheduled maintenance will be announced when possible</li>
                      <li>• Emergency maintenance may occur without notice</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Service Modifications</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• We may modify features, pricing, or terms with reasonable notice</li>
                      <li>• Significant changes will be communicated via email or service notifications</li>
                      <li>• Continued use constitutes acceptance of modifications</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Payment and Billing */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Payment and Billing</h2>
                <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">Current Offering</h3>
                  <p className="text-gray-300">
                    NexusRank Pro currently operates with a freemium model with demo Pro access. 
                    Paid subscriptions may be introduced in the future with advance notice.
                  </p>
                </div>
                <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                  <h3 className="text-xl font-bold text-white mb-4">Future Billing Terms</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Billing cycles and payment methods will be clearly disclosed</li>
                    <li>• All fees are non-refundable unless required by law</li>
                    <li>• Price changes will be communicated with 30 days notice</li>
                    <li>• Failed payments may result in service suspension</li>
                  </ul>
                </div>
              </section>

              {/* Privacy */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Privacy and Data Protection</h2>
                <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                  <p className="text-gray-300 mb-4">
                    Your privacy is important to us. Our data collection and use practices are outlined 
                    in our <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Privacy Policy</a>, which forms part of these terms.
                  </p>
                  <h4 className="text-lg font-bold text-white mb-2">Key Privacy Points</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li>• We do not store your content after processing</li>
                    <li>• Usage data is stored locally in your browser</li>
                    <li>• Technical data may be collected for service improvement</li>
                  </ul>
                </div>
              </section>

              {/* Disclaimers */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Disclaimers and Limitations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Service Disclaimers</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• AI-generated content may contain inaccuracies or biases</li>
                      <li>• Users should review and verify all generated content</li>
                      <li>• We do not guarantee specific results or outcomes</li>
                      <li>• Service is provided "as is" without warranties</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Limitation of Liability</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Our liability is limited to the amount paid for the service</li>
                      <li>• We are not liable for indirect, incidental, or consequential damages</li>
                      <li>• Users are responsible for backup and data protection</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Termination */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Termination</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Termination by You</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• You may stop using the service at any time</li>
                      <li>• Clear browser data to remove usage tracking</li>
                      <li>• Contact us to delete any account information</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Termination by Us</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• We may suspend access for violation of terms</li>
                      <li>• Permanent termination for serious or repeated violations</li>
                      <li>• Notice will be provided when reasonably possible</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Governing Law and Disputes</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <ul className="space-y-2 text-gray-300">
                    <li>• These terms are governed by applicable international laws</li>
                    <li>• Disputes will be resolved through good faith negotiation</li>
                    <li>• Mediation or arbitration may be required for unresolved disputes</li>
                    <li>• Users retain rights available under consumer protection laws</li>
                  </ul>
                </div>
              </section>

              {/* Changes to Terms */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Changes to Terms</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 mb-4">
                    We reserve the right to modify these terms at any time. Material changes will be 
                    communicated through:
                  </p>
                  <ul className="space-y-2 text-gray-300 mb-4">
                    <li>• Email notification to registered users</li>
                    <li>• Service announcements</li>
                    <li>• Updated "Last modified" date on this page</li>
                  </ul>
                  <p className="text-gray-300">
                    Continued use of the service after changes constitutes acceptance of new terms.
                  </p>
                </div>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Contact Information</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li>• <strong className="text-white">Email:</strong> legal@nexusrankpro.com</li>
                    <li>• <strong className="text-white">Contact Form:</strong> <a href="/contact" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Contact Page</a></li>
                  </ul>
                </div>
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}