import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Cookie, Settings, Trash2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function CookiePolicy() {
  const clearData = () => {
    localStorage.removeItem('nexusrank_usage');
    localStorage.removeItem('nexusrank_pro');
    toast({
      description: 'Your NexusRank Pro data has been cleared successfully.',
      variant: 'success',
    });
  };

  return (
    <>
      <title>Cookie Policy - NexusRank Pro | Data Storage & Cookies</title>
      <meta name="description" content="Cookie Policy for NexusRank Pro. Learn about how we use cookies and similar technologies in our AI-powered SEO tools. GDPR compliant cookie handling." />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Cookie <span className="highlight">Policy</span>
              </h1>
              <p className="text-lg text-gray-400">
                Last updated: August 26, 2025
              </p>
            </div>

            {/* Minimal Cookie Usage Highlight */}
            <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl p-8 mb-12">
              <div className="flex items-center gap-4 mb-4">
                <Cookie className="w-8 h-8 text-cyan-400" />
                <h2 className="text-2xl font-bold text-white">Minimal Cookie Usage</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                NexusRank Pro uses minimal cookies and relies primarily on local browser storage 
                for functionality. We prioritize your privacy and avoid unnecessary tracking.
              </p>
            </div>

            <div className="space-y-12">
              {/* What Are Cookies */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">What Are Cookies</h2>
                <p className="text-gray-300 leading-relaxed">
                  Cookies are small text files that are placed on your device when you visit our website. 
                  They help us provide you with a better experience by remembering your preferences and 
                  analyzing how you use our service.
                </p>
              </section>

              {/* Types of Cookies */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Types of Cookies We Use</h2>
                
                <h3 className="text-2xl font-bold mb-4 text-white">Essential Cookies</h3>
                <div className="space-y-4 mb-8">
                  {[
                    {
                      name: 'Local Storage',
                      purpose: 'Stores usage counts and Pro status',
                      duration: 'Persistent until cleared',
                      necessity: 'Essential'
                    },
                    {
                      name: 'Session Storage',
                      purpose: 'Temporary data for current session',
                      duration: 'Session only',
                      necessity: 'Essential'
                    }
                  ].map((cookie, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <div>
                        <h4 className="text-white font-bold">{cookie.name}</h4>
                        <p className="text-gray-400 text-sm">{cookie.purpose}</p>
                        <p className="text-gray-500 text-xs">{cookie.duration}</p>
                      </div>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {cookie.necessity}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">Third-Party Cookies</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Google Fonts',
                      purpose: 'Font loading and caching',
                      duration: 'Varies',
                      necessity: 'Functional'
                    },
                    {
                      name: 'Hosting Provider',
                      purpose: 'Security and performance',
                      duration: 'Session/Persistent',
                      necessity: 'Essential'
                    }
                  ].map((cookie, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <div>
                        <h4 className="text-white font-bold">{cookie.name}</h4>
                        <p className="text-gray-400 text-sm">{cookie.purpose}</p>
                        <p className="text-gray-500 text-xs">{cookie.duration}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        cookie.necessity === 'Essential' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-blue-600 text-white'
                      }`}>
                        {cookie.necessity}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Cookie Categories */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Cookie Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: Settings,
                      title: 'Essential Cookies',
                      description: 'Required for the website to function properly. These cannot be disabled as they are necessary for core functionality like usage tracking and Pro access.',
                      color: 'green'
                    },
                    {
                      icon: Cookie,
                      title: 'Functional Cookies',
                      description: 'Enhance your experience by remembering preferences and improving performance. These can be disabled in your browser settings.',
                      color: 'blue'
                    },
                    {
                      icon: Settings,
                      title: 'Analytics Cookies',
                      description: 'Currently not used. If implemented in the future, these would help us understand how users interact with our service to improve functionality.',
                      color: 'purple'
                    }
                  ].map((category, index) => {
                    const Icon = category.icon;
                    const colorClasses = {
                      green: 'from-green-500 to-emerald-500',
                      blue: 'from-blue-500 to-cyan-500',
                      purple: 'from-purple-500 to-pink-500'
                    };
                    return (
                      <div key={index} className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                        <div className={`w-16 h-16 bg-gradient-to-r ${colorClasses[category.color]} rounded-xl flex items-center justify-center mb-4`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-3">{category.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{category.description}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Local Storage vs Cookies */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Local Storage vs Cookies</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">What We Store Locally</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• <strong className="text-white">nexusrank_usage:</strong> Tracks how many times you've used each tool</li>
                      <li>• <strong className="text-white">nexusrank_pro:</strong> Stores your Pro user status</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Benefits of Local Storage</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Data stays on your device and is not sent to servers</li>
                      <li>• Faster access and better performance</li>
                      <li>• More storage capacity than traditional cookies</li>
                      <li>• You have full control over this data</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Managing Preferences */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Managing Your Cookie Preferences</h2>
                
                <h3 className="text-2xl font-bold mb-4 text-white">Browser Controls</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {[
                    { browser: 'Chrome', path: 'Settings → Privacy and Security → Cookies and other site data' },
                    { browser: 'Firefox', path: 'Settings → Privacy & Security → Cookies and Site Data' },
                    { browser: 'Safari', path: 'Preferences → Privacy → Manage Website Data' },
                    { browser: 'Edge', path: 'Settings → Site permissions → Cookies and site data' }
                  ].map((browser, index) => (
                    <div key={index} className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <h4 className="text-white font-bold mb-2">{browser.browser}</h4>
                      <p className="text-gray-400 text-sm">{browser.path}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">Clear NexusRank Data</h3>
                <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                  <p className="text-gray-300 mb-4">
                    You can clear your NexusRank Pro data at any time. This will reset your usage 
                    counts and Pro status:
                  </p>
                  <button
                    onClick={clearData}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                    data-testid="clear-data-btn"
                  >
                    <Trash2 size={18} />
                    Clear My Data
                  </button>
                  <p className="text-gray-500 text-sm mt-2">
                    This action cannot be undone. Your usage counts will be reset to 0.
                  </p>
                </div>
              </section>

              {/* Third-Party Services */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Third-Party Services</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-3">Google Fonts</h3>
                    <p className="text-gray-300">
                      We use Google Fonts to provide better typography. Google may collect technical 
                      information when fonts are loaded. You can block this by disabling web fonts 
                      in your browser or using a content blocker.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-3">Font Awesome</h3>
                    <p className="text-gray-300">
                      Font Awesome provides our icons via CDN. They may collect basic technical data 
                      for service delivery. This does not involve personal data collection.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-3">Hosting Provider</h3>
                    <p className="text-gray-300">
                      Our service is hosted on optimized infrastructure, which may use cookies for security, 
                      performance optimization, and DDoS protection. These cookies are essential 
                      for service delivery.
                    </p>
                  </div>
                </div>
              </section>

              {/* Cookie Consent */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Cookie Consent</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 leading-relaxed">
                    By using our website, you consent to our use of cookies as described in this policy. 
                    Since we only use essential cookies and local storage for functionality, no additional 
                    consent is required. You can control and delete cookies through your browser settings 
                    at any time.
                  </p>
                </div>
              </section>

              {/* Changes to Policy */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Changes to This Policy</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 leading-relaxed">
                    We may update this Cookie Policy from time to time to reflect changes in our practices 
                    or for other operational, legal, or regulatory reasons. We will notify you of any 
                    material changes by posting the new policy on this page with an updated date.
                  </p>
                </div>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">Contact Us</h2>
                <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-300 mb-4">
                    If you have any questions about this Cookie Policy, please contact us:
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