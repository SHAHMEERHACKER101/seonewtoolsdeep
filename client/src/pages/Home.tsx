import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ToolModal } from '@/components/ToolModal';
import { GlobalProModal } from '@/components/ProModal';
import { 
  PenTool, 
  UserCheck, 
  Search, 
  RefreshCw, 
  CheckCircle, 
  Sparkles,
  Brain,
  Gift,
  Shield,
  Smartphone,
  Zap,
  Download
} from 'lucide-react';
import { ToolType } from '@shared/schema';

const TOOLS = [
  {
    id: 'seo-write' as ToolType,
    title: 'AI SEO Writer',
    description: 'Generate comprehensive, SEO-optimized articles up to 5,000 words. Perfect for blogs, landing pages, and content marketing.',
    icon: PenTool,
    features: ['5000+ Words', 'SEO Optimized', 'Human-like'],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'humanize' as ToolType,
    title: 'AI Humanizer',
    description: 'Transform AI-generated text to sound 100% human-written. Bypass AI detectors with natural language patterns.',
    icon: UserCheck,
    features: ['100% Human', 'Undetectable', 'Natural Flow'],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 'detect' as ToolType,
    title: 'AI Detector',
    description: 'Detect AI-generated content with high accuracy. Get probability scores and detailed analysis reports.',
    icon: Search,
    features: ['High Accuracy', 'Detailed Report', 'Instant Results'],
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 'paraphrase' as ToolType,
    title: 'Paraphrasing Tool', 
    description: 'Rewrite content while preserving meaning. Create unique versions for plagiarism-free content.',
    icon: RefreshCw,
    features: ['100% Unique', 'Same Meaning', 'Natural Style'],
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 'grammar' as ToolType,
    title: 'Grammar Checker',
    description: 'Fix grammar, spelling, and punctuation errors instantly. Professional editing for flawless content.',
    icon: CheckCircle,
    features: ['Error-Free', 'Professional', 'Instant Fix'],
    gradient: 'from-indigo-500 to-blue-500'
  },
  {
    id: 'improve' as ToolType,
    title: 'Text Improver',
    description: 'Enhance clarity, fluency, and professionalism. Transform basic text into engaging, polished content.',
    icon: Sparkles,
    features: ['Enhanced Clarity', 'Professional', 'Engaging'],
    gradient: 'from-cyan-500 to-teal-500'
  }
];

const FEATURES = [
  {
    icon: Brain,
    title: 'Advanced AI Technology',
    description: 'Powered by cutting-edge AI models for superior content generation and analysis.'
  },
  {
    icon: Gift,
    title: 'Freemium Model',
    description: 'Get 1 free use per tool to test our quality. Upgrade to Pro for unlimited access.'
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your content is never stored. We process and return results without data retention.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Ready',
    description: 'Responsive design works perfectly on desktop, tablet, and mobile devices.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized infrastructure for instant AI processing worldwide.'
  },
  {
    icon: Download,
    title: 'PWA Support',
    description: 'Install as a progressive web app for offline access and better performance.'
  }
];

export function Home() {
  const [selectedTool, setSelectedTool] = useState<ToolType | null>(null);
  const [isToolModalOpen, setIsToolModalOpen] = useState(false);

  const openTool = (toolId: ToolType) => {
    setSelectedTool(toolId);
    setIsToolModalOpen(true);
  };

  const closeToolModal = () => {
    setIsToolModalOpen(false);
    setSelectedTool(null);
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <title>NexusRank Pro - AI-Powered SEO Toolkit | Content Writing Tools 2025</title>
      <meta name="description" content="Professional AI-powered SEO and writing tools for content creators, marketers, and businesses. AI SEO writer, humanizer, detector, grammar checker, and more. Free AI content tools with unlimited pro access." />
      <meta name="keywords" content="AI SEO tools, content writing software, AI humanizer, AI detector, grammar checker, paraphrasing tool, text improver, SEO content generator, free AI writing tools, content marketing tools" />
      
      <div className="min-h-screen bg-black text-white">
        <Navigation />
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4 relative overflow-hidden">
          <div className="bg-grid absolute inset-0 opacity-20"></div>
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="mb-8">
              <a
                href="https://www.patreon.com/posts/seo-tools-137228615?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-black px-6 py-3 rounded-full font-bold text-lg hover:from-cyan-300 hover:to-purple-400 transition-all btn-3d"
                data-testid="hero-unlimited-access"
              >
                🚀 Get Unlimited Access Now
              </a>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              AI-Powered <span className="highlight">SEO Toolkit</span> for Modern Content Creators
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Transform your content strategy with 6 professional AI tools. 
              Generate SEO articles, humanize AI text, detect AI content, and enhance your writing with cutting-edge technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-3d bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold px-8 py-4 rounded-lg text-lg hover:from-cyan-300 hover:to-purple-400 transition-all"
                data-testid="hero-start-creating"
              >
                Start Creating Free
              </button>
              <a
                href="/about"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-gray-600 text-white font-bold px-8 py-4 rounded-lg text-lg hover:border-cyan-400 hover:text-cyan-400 transition-all"
                data-testid="hero-learn-more"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools" className="py-20 px-4 bg-gray-950">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Professional <span className="highlight">AI Tools</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Six powerful AI tools designed for content creators, marketers, and businesses. 
                Get 1 free use per tool, upgrade to Pro for unlimited access.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.id}
                    onClick={() => openTool(tool.id)}
                    className="card-3d bg-gray-900 border border-gray-700 rounded-xl p-6 cursor-pointer hover:border-cyan-400 transition-all"
                    data-testid={`tool-card-${tool.id}`}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${tool.gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3">{tool.title}</h3>
                    <p className="text-gray-400 mb-4 leading-relaxed">{tool.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {tool.features.map((feature) => (
                        <span
                          key={feature}
                          className="bg-gray-800 text-cyan-400 px-3 py-1 rounded-full text-sm font-medium border border-gray-600"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Why Choose <span className="highlight">NexusRank Pro</span>?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 bg-gray-900 border border-gray-700 rounded-xl hover:border-cyan-400 transition-all card-3d"
                    data-testid={`feature-${index}`}
                  >
                    <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-10 h-10 text-black" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Footer />
        
        {/* Modals */}
        <ToolModal 
          isOpen={isToolModalOpen} 
          onClose={closeToolModal} 
          tool={selectedTool} 
        />
        <GlobalProModal />
      </div>
    </>
  );
}