import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Shield, Lock, Eye, Users } from 'lucide-react';

export function PrivacyPolicy() {
  return (
    <>
      <title>Privacy Policy - NexusRank Pro | Data Protection & Privacy</title>
      <meta name="description" content="Privacy Policy for NexusRank Pro. Learn how we protect your data and privacy when using our AI-powered SEO tools. GDPR compliant data handling." />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Privacy <span className="highlight">Policy</span>
              </h1>
              <p className="text-lg text-gray-400">
                Last updated: August 26, 2025
              </p>
            </div>

            {/* Privacy First Highlight */}
            <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl p-8 mb-12">
              <div className="flex items-center gap-4 mb-4">
                <Shield className="w-8 h-8 text-cyan-400" />
                <h2 className="text-2xl font-bold text-white">Privacy-First Approach</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                <strong className="text-white">We do NOT store your content.</strong> All text you submit for AI processing 
                is immediately discarded after generating results. Your content never touches our databases.
              </p>
            </div>

            <div className="space-y-12">
              {/* Introduction */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Introduction</h2>
                <p className="text-gray-300 leading-relaxed">
                  NexusRank Pro ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you use our AI-powered SEO toolkit service.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Information We Collect</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-cyan-400" />
                      <h3 className="text-xl font-bold text-white">Information You Provide</h3>
                    </div>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong>Text Content:</strong> Content you submit to our AI tools for processing</li>
                      <li>• <strong>Account Information:</strong> When you upgrade to Pro (username, password)</li>
                      <li>• <strong>Contact Information:</strong> Email address when you contact support</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                      <Eye className="w-6 h-6 text-cyan-400" />
                      <h3 className="text-xl font-bold text-white">Automatically Collected</h3>
                    </div>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong>Usage Data:</strong> Tool usage counts stored locally in your browser</li>
                      <li>• <strong>Technical Data:</strong> IP address, browser type, device information</li>
                      <li>• <strong>Performance Data:</strong> Service response times and error logs</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* How We Use Information */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">How We Use Your Information</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <ul className="space-y-3 text-gray-300">
                    <li>• <strong className="text-white">Service Provision:</strong> Processing your text through AI models</li>
                    <li>• <strong className="text-white">Usage Tracking:</strong> Managing free usage limits and Pro access</li>
                    <li>• <strong className="text-white">Service Improvement:</strong> Analyzing performance and fixing issues</li>
                    <li>• <strong className="text-white">Communication:</strong> Responding to support requests</li>
                    <li>• <strong className="text-white">Security:</strong> Preventing abuse and maintaining service integrity</li>
                  </ul>
                </div>
              </section>

              {/* Data Retention */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Data Retention and Storage</h2>
                <div className="space-y-6">
                  <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                    <h3 className="text-xl font-bold text-white mb-4">What We Store</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong className="text-white">Usage Counts:</strong> Stored locally in your browser only</li>
                      <li>• <strong className="text-white">Pro Status:</strong> Stored locally in your browser only</li>
                      <li>• <strong className="text-white">Technical Logs:</strong> Anonymized error logs for 30 days maximum</li>
                      <li>• <strong className="text-white">Support Communications:</strong> Contact form submissions for 1 year</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Third-Party Services */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Third-Party Services</h2>
                <div className="space-y-4">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-bold text-white mb-2">AI Processing</h3>
                    <p className="text-gray-300">
                      We use advanced AI services to process your content. Your text is sent to AI servers 
                      for processing and immediately discarded. The AI provider's privacy policy applies to this processing.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-bold text-white mb-2">CDN Services</h3>
                    <p className="text-gray-300">
                      We use content delivery networks (Google Fonts, Font Awesome) for faster loading. 
                      These services may collect basic technical information.
                    </p>
                  </div>
                </div>
              </section>

              {/* Data Security */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Data Security</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lock className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-xl font-bold text-white">Security Measures</h3>
                  </div>
                  <ul className="space-y-2 text-gray-300">
                    <li>• <strong className="text-white">Encryption:</strong> All data transmission uses HTTPS encryption</li>
                    <li>• <strong className="text-white">Access Control:</strong> Strict access controls on our infrastructure</li>
                    <li>• <strong className="text-white">Regular Audits:</strong> Security reviews and vulnerability assessments</li>
                    <li>• <strong className="text-white">Incident Response:</strong> Procedures for handling security incidents</li>
                  </ul>
                </div>
              </section>

              {/* Your Rights */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Your Rights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-bold text-white mb-4">Data Control</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong>Access:</strong> Request information about data we may have</li>
                      <li>• <strong>Deletion:</strong> Request deletion of your account data</li>
                      <li>• <strong>Correction:</strong> Update incorrect information</li>
                      <li>• <strong>Portability:</strong> Export your data in machine-readable format</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-bold text-white mb-4">Browser Controls</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong>Clear Local Data:</strong> Clear browser storage to reset usage counts</li>
                      <li>• <strong>Disable Cookies:</strong> Control cookie preferences in your browser</li>
                      <li>• <strong>Private Browsing:</strong> Use incognito mode for enhanced privacy</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* International Transfers */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">International Data Transfers</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 leading-relaxed">
                    Our services operate globally through optimized infrastructure. Your data may be processed 
                    in countries outside your residence. We ensure appropriate safeguards are in place for 
                    international transfers, including adherence to applicable data protection laws.
                  </p>
                </div>
              </section>

              {/* Children's Privacy */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Children's Privacy</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 leading-relaxed">
                    Our service is not intended for children under 13 years of age. We do not knowingly 
                    collect personal information from children under 13. If you believe we have collected 
                    information from a child under 13, please contact us immediately.
                  </p>
                </div>
              </section>

              {/* Changes to Policy */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Changes to This Policy</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of any changes 
                    by posting the new Privacy Policy on this page and updating the "Last updated" date. 
                    Your continued use of the service after changes constitutes acceptance of the new policy.
                  </p>
                </div>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Contact Us</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 mb-4">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li>• <strong className="text-white">Email:</strong> privacy@nexusrankpro.com</li>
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