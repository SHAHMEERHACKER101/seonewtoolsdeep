import { useState } from 'react';
import { X, Copy, Download, Loader2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';
import { ToolType } from '@shared/schema';

interface ToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  tool: ToolType | null;
}

const TOOL_CONFIG = {
  'seo-write': {
    title: 'AI SEO Writer',
    placeholder: 'Enter your topic or keywords for the SEO article (e.g., "Benefits of yoga for mental health", "Digital marketing strategies 2025")...',
    description: 'Generate comprehensive, SEO-optimized articles up to 5,000 words with proper structure, headings, and keyword integration.'
  },
  'humanize': {
    title: 'AI Humanizer', 
    placeholder: 'Paste AI-generated text that you want to humanize and make sound more natural...',
    description: 'Transform AI-generated text to sound 100% human-written with natural language patterns and conversational flow.'
  },
  'detect': {
    title: 'AI Detector',
    placeholder: 'Paste text to analyze for AI content detection and get probability scores...',
    description: 'Detect AI-generated content with high accuracy and get detailed probability scores and analysis reports.'
  },
  'paraphrase': {
    title: 'Paraphrasing Tool',
    placeholder: 'Enter text that you want to paraphrase and rewrite in a unique way...',
    description: 'Rewrite content while preserving meaning to create unique versions for plagiarism-free content.'
  },
  'grammar': {
    title: 'Grammar Checker',
    placeholder: 'Paste text to check and fix grammar, spelling, and punctuation errors...',
    description: 'Fix grammar, spelling, and punctuation errors instantly with professional editing for flawless content.'
  },
  'improve': {
    title: 'Text Improver',
    placeholder: 'Enter text that you want to improve for better clarity, fluency, and professionalism...',
    description: 'Enhance clarity, fluency, and professionalism to transform basic text into engaging, polished content.'
  }
};

export function ToolModal({ isOpen, onClose, tool }: ToolModalProps) {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ text, tool }: { text: string; tool: ToolType }) => {
      return apiRequest(`/api/ai/${tool}`, {
        method: 'POST',
        body: JSON.stringify({ text }),
      });
    },
    onSuccess: (data) => {
      setOutputText(data.content);
      toast({
        description: 'Content processed successfully!',
        variant: 'success',
      });
    },
    onError: (error: any) => {
      const errorMessage = error.message || 'Processing failed';
      
      if (error.message?.includes('upgrade') || error.message?.includes('limit')) {
        // Show Pro modal instead of error
        const event = new CustomEvent('showProModal');
        window.dispatchEvent(event);
      } else {
        toast({
          description: errorMessage,
          variant: 'destructive',
        });
      }
    },
  });

  const handleProcess = () => {
    if (!inputText.trim() || !tool) return;
    
    mutation.mutate({ text: inputText.trim(), tool });
  };

  const handleCopy = async () => {
    if (!outputText) return;
    
    try {
      await navigator.clipboard.writeText(outputText);
      toast({
        description: 'Content copied to clipboard!',
        variant: 'success',
      });
    } catch (error) {
      toast({
        description: 'Failed to copy content',
        variant: 'destructive',
      });
    }
  };

  const handleDownload = () => {
    if (!outputText || !tool) return;
    
    const config = TOOL_CONFIG[tool];
    const filename = `${config.title.replace(/\s+/g, '_').toLowerCase()}_output.txt`;
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      description: 'Content downloaded successfully!',
      variant: 'success',
    });
  };

  const handleClose = () => {
    setInputText('');
    setOutputText('');
    onClose();
  };

  if (!isOpen || !tool) return null;

  const config = TOOL_CONFIG[tool];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-white">{config.title}</h2>
            <p className="text-gray-400 text-sm mt-1">{config.description}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            data-testid="tool-modal-close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-white font-semibold">Input Text</label>
              <span className="text-xs text-gray-400">
                {inputText.length} characters
              </span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={config.placeholder}
              className="w-full h-64 p-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
              data-testid="tool-input"
            />
            <div className="flex gap-3">
              <button
                onClick={handleProcess}
                disabled={!inputText.trim() || mutation.isPending}
                className="btn-3d flex-1 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                data-testid="process-btn"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Process Text'
                )}
              </button>
              <button
                onClick={() => setInputText('')}
                className="px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                data-testid="clear-input"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-white font-semibold">Generated Content</label>
              <span className="text-xs text-gray-400">
                {outputText.length} characters
              </span>
            </div>
            <textarea
              value={outputText}
              readOnly
              placeholder="Generated content will appear here..."
              className="w-full h-64 p-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none"
              data-testid="tool-output"
            />
            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                disabled={!outputText}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                data-testid="copy-output"
              >
                <Copy size={16} />
                Copy
              </button>
              <button
                onClick={handleDownload}
                disabled={!outputText}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                data-testid="download-output"
              >
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}