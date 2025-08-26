import { Link } from 'wouter';
import { Rocket, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="h-8 w-8 text-cyan-400" />
              <span className="text-2xl font-mono font-bold text-white">NexusRank Pro</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Professional AI-powered SEO toolkit for modern content creators. 
              Transform your content strategy with cutting-edge AI technology.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-white font-semibold mb-4">AI Tools</h3>
            <div className="space-y-3">
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="seo-write"
                data-testid="footer-tool-seo-writer"
              >
                AI SEO Writer
              </button>
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="humanize"
                data-testid="footer-tool-humanizer"
              >
                AI Humanizer
              </button>
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="detect"
                data-testid="footer-tool-detector"
              >
                AI Detector
              </button>
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="paraphrase"
                data-testid="footer-tool-paraphraser"
              >
                Paraphrasing Tool
              </button>
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="grammar"
                data-testid="footer-tool-grammar"
              >
                Grammar Checker
              </button>
              <button 
                className="block text-gray-400 hover:text-cyan-400 transition-colors text-left"
                data-tool="improve"
                data-testid="footer-tool-improver"
              >
                Text Improver
              </button>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <div className="space-y-3">
              <Link 
                href="/about" 
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
                data-testid="footer-about"
              >
                <span target="_blank" rel="noopener noreferrer">About Us</span>
              </Link>
              <Link 
                href="/contact" 
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
                data-testid="footer-contact"
              >
                <span target="_blank" rel="noopener noreferrer">Contact</span>
              </Link>
              <Link 
                href="/privacy" 
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
                data-testid="footer-privacy"
              >
                <span target="_blank" rel="noopener noreferrer">Privacy Policy</span>
              </Link>
              <Link 
                href="/terms" 
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
                data-testid="footer-terms"
              >
                <span target="_blank" rel="noopener noreferrer">Terms of Service</span>
              </Link>
              <Link 
                href="/cookie-policy" 
                className="block text-gray-400 hover:text-cyan-400 transition-colors"
                data-testid="footer-cookies"
              >
                <span target="_blank" rel="noopener noreferrer">Cookie Policy</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 NexusRank Pro. All rights reserved. Powered by advanced AI technology.
            </p>
            <a
              href="https://www.patreon.com/posts/seo-tools-137228615?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors mt-4 md:mt-0"
              data-testid="footer-support"
            >
              Support Us <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}