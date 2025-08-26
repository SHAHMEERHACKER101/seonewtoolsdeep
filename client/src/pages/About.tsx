import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Brain, Gift, Shield, Zap, PenTool, UserCheck, Search, RefreshCw, CheckCircle, Sparkles } from 'lucide-react';

export function About() {
  return (
    <>
      <title>About NexusRank Pro - AI-Powered SEO Tools | Professional Content Creation</title>
      <meta name="description" content="Learn about NexusRank Pro, the professional AI-powered SEO toolkit designed for content creators, marketers, and businesses. Discover our mission, technology, and tools." />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                About <span className="highlight">NexusRank Pro</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Empowering content creators with professional AI-powered SEO tools
              </p>
            </div>

            {/* Mission */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Our Mission</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  NexusRank Pro is dedicated to democratizing access to professional-grade AI writing and SEO tools. 
                  We believe that every content creator, regardless of their budget or technical expertise, 
                  should have access to cutting-edge AI technology that can transform their content strategy.
                </p>
                <p>
                  Our platform combines the power of advanced AI with intuitive design to deliver 
                  six essential tools that cover every aspect of content creation and optimization.
                </p>
              </div>
            </section>

            {/* What Makes Us Different */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-cyan-400">What Makes Us Different</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    icon: Brain,
                    title: 'Advanced AI Technology',
                    description: 'Powered by cutting-edge AI models for superior content generation and analysis.'
                  },
                  {
                    icon: Gift,
                    title: 'Freemium Model', 
                    description: '1 free use per tool to test our quality, with affordable Pro upgrades for unlimited access.'
                  },
                  {
                    icon: Shield,
                    title: 'Privacy First',
                    description: 'Your content is never stored. We process and return results without data retention.'
                  },
                  {
                    icon: Zap,
                    title: 'Lightning Fast',
                    description: 'Optimized infrastructure for instant AI processing worldwide.'
                  }
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex gap-4 p-6 bg-gray-900 rounded-xl border border-gray-700">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-gray-400">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Our AI Tools */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-cyan-400">Our AI-Powered Tools</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: PenTool,
                    title: 'AI SEO Writer',
                    description: 'Generate comprehensive, SEO-optimized articles up to 5,000 words with proper structure, headings, and keyword integration.'
                  },
                  {
                    icon: UserCheck,
                    title: 'AI Humanizer',
                    description: 'Transform AI-generated text to sound 100% human-written with natural language patterns and conversational flow.'
                  },
                  {
                    icon: Search,
                    title: 'AI Detector',
                    description: 'Detect AI-generated content with high accuracy and get detailed probability scores and analysis reports.'
                  },
                  {
                    icon: RefreshCw,
                    title: 'Paraphrasing Tool',
                    description: 'Rewrite content while preserving meaning to create unique versions for plagiarism-free content.'
                  },
                  {
                    icon: CheckCircle,
                    title: 'Grammar Checker',
                    description: 'Fix grammar, spelling, and punctuation errors instantly with professional editing for flawless content.'
                  },
                  {
                    icon: Sparkles,
                    title: 'Text Improver',
                    description: 'Enhance clarity, fluency, and professionalism to transform basic text into engaging, polished content.'
                  }
                ].map((tool, index) => {
                  const Icon = tool.icon;
                  return (
                    <div key={index} className="flex gap-4 p-6 bg-gray-900 rounded-xl border border-gray-700">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2">{tool.title}</h3>
                        <p className="text-gray-400">{tool.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Technology */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Technology & Infrastructure</h2>
              <div className="bg-gray-900 rounded-xl border border-gray-700 p-6">
                <p className="text-gray-300 mb-4">
                  NexusRank Pro is built on modern, scalable infrastructure designed for performance and reliability:
                </p>
                <ul className="space-y-2 text-gray-300">
                  <li><strong className="text-white">Advanced AI Models:</strong> Cutting-edge language models for superior content generation</li>
                  <li><strong className="text-white">Cloud Infrastructure:</strong> Serverless backend for global edge computing</li>
                  <li><strong className="text-white">Fast Hosting:</strong> Optimized frontend hosting with global CDN</li>
                  <li><strong className="text-white">Progressive Web App:</strong> Installable app with offline functionality</li>
                  <li><strong className="text-white">Responsive Design:</strong> Optimized for desktop, tablet, and mobile devices</li>
                </ul>
              </div>
            </section>

            {/* CTA */}
            <section className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Content?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of content creators who trust NexusRank Pro for their AI-powered content needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold px-8 py-4 rounded-lg hover:from-cyan-300 hover:to-purple-400 transition-all"
                >
                  Try Our Tools
                </a>
                <a
                  href="/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-gray-600 text-white font-bold px-8 py-4 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition-all"
                >
                  Contact Us
                </a>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}