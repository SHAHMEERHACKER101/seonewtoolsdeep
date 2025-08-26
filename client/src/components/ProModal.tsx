import { useState, useEffect } from 'react';
import { X, Unlock, ExternalLink } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProModal({ isOpen, onClose }: ProModalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const loginMutation = useMutation({
    mutationFn: async ({ username, password }: { username: string; password: string }) => {
      return apiRequest('/api/auth/pro-login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
    },
    onSuccess: () => {
      localStorage.setItem('nexusrank_pro', 'true');
      toast({
        description: 'Pro access activated! You now have unlimited usage.',
        variant: 'success',
      });
      onClose();
      setUsername('');
      setPassword('');
    },
    onError: (error: any) => {
      toast({
        description: error.message || 'Login failed',
        variant: 'destructive',
      });
    },
  });

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) return;
    loginMutation.mutate({ username: username.trim(), password: password.trim() });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <Unlock className="h-6 w-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Upgrade Required</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            data-testid="pro-modal-close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-2">
              Free Usage Limit Reached
            </h3>
            <p className="text-gray-400 text-sm">
              You've used your free access for this tool. Get unlimited access to all tools with Pro.
            </p>
          </div>

          {/* Pro Login Form */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Pro Login</h4>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                data-testid="pro-username"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                data-testid="pro-password"
              />
              <button
                onClick={handleLogin}
                disabled={!username.trim() || !password.trim() || loginMutation.isPending}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                data-testid="pro-login-btn"
              >
                {loginMutation.isPending ? 'Logging in...' : 'Login to Pro'}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-900 text-gray-400">or</span>
            </div>
          </div>

          {/* Unlimited Access */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Get Unlimited Access</h4>
            <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg p-4">
              <h5 className="text-white font-semibold mb-2">Pro Features:</h5>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Unlimited usage of all 6 AI tools</li>
                <li>• Priority processing & faster results</li>
                <li>• Advanced AI capabilities</li>
                <li>• Premium support</li>
                <li>• No usage limits or restrictions</li>
              </ul>
            </div>
            <a
              href="https://www.patreon.com/posts/seo-tools-137228615?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-3d bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:from-cyan-300 hover:to-purple-400 transition-all"
              data-testid="unlimited-access-btn"
            >
              Get Unlimited Access <ExternalLink size={16} />
            </a>
          </div>

          <p className="text-xs text-gray-500 text-center">
            Support us to keep the tools free and get unlimited access to all features.
          </p>
        </div>
      </div>
    </div>
  );
}

// Global ProModal component that listens for events
export function GlobalProModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleShowProModal = () => setIsOpen(true);
    window.addEventListener('showProModal', handleShowProModal);
    return () => window.removeEventListener('showProModal', handleShowProModal);
  }, []);

  return <ProModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
}