import { Link, useLocation } from 'wouter';
import { Menu, X, Rocket } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-20 border-b border-gray-800 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-mono font-bold text-xl" data-testid="nav-logo">
            <Rocket className="h-6 w-6 text-cyan-400" />
            <span className="text-white">NexusRank Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`transition-colors hover:text-cyan-400 ${location === '/' ? 'text-cyan-400' : 'text-gray-300'}`}
              data-testid="nav-home"
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors hover:text-cyan-400 ${location === '/about' ? 'text-cyan-400' : 'text-gray-300'}`}
              data-testid="nav-about"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors hover:text-cyan-400 ${location === '/contact' ? 'text-cyan-400' : 'text-gray-300'}`}
              data-testid="nav-contact"
            >
              Contact
            </Link>
            
            {/* Unlimited Access Button */}
            <a
              href="https://www.patreon.com/posts/seo-tools-137228615?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d bg-gradient-to-r from-cyan-400 to-purple-500 text-black px-4 py-2 rounded-lg font-semibold hover:from-cyan-300 hover:to-purple-400 transition-all"
              data-testid="nav-unlimited-access"
            >
              Unlimited Access
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white focus:outline-none"
            data-testid="nav-mobile-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              <Link 
                href="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`py-2 transition-colors hover:text-cyan-400 ${location === '/' ? 'text-cyan-400' : 'text-gray-300'}`}
                data-testid="nav-mobile-home"
              >
                Home
              </Link>
              <Link 
                href="/about" 
                onClick={() => setIsMenuOpen(false)}
                className={`py-2 transition-colors hover:text-cyan-400 ${location === '/about' ? 'text-cyan-400' : 'text-gray-300'}`}
                data-testid="nav-mobile-about"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className={`py-2 transition-colors hover:text-cyan-400 ${location === '/contact' ? 'text-cyan-400' : 'text-gray-300'}`}
                data-testid="nav-mobile-contact"
              >
                Contact
              </Link>
              <a
                href="https://www.patreon.com/posts/seo-tools-137228615?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-cyan-400 to-purple-500 text-black px-4 py-2 rounded-lg font-semibold text-center mt-2"
                data-testid="nav-mobile-unlimited-access"
              >
                Unlimited Access
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}