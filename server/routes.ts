import express from 'express';
import { ToolType } from '../shared/schema';
import { DeepSeekAPI } from './deepseek';

const router = express.Router();
const deepSeekAPI = new DeepSeekAPI();

// Pro credentials (hidden from users)
const PRO_CREDENTIALS = {
  username: 'prouser606',
  password: 'tUChSUZ7drfMkYm'
};

// Tool prompts
const PROMPTS = {
  'seo-write': `You are a professional SEO content writer. Create comprehensive, SEO-optimized articles that are:
- 1000-5000 words long with proper structure
- Include H1, H2, H3 headings for readability
- Naturally incorporate keywords without stuffing
- Include engaging introductions and conclusions
- Use short paragraphs and bullet points
- Write in a conversational, human-like tone
- Include actionable tips and insights
- Ensure content is factual and valuable

Format with proper markdown headings and structure.`,
  
  'humanize': `You are an expert at making AI-generated text sound naturally human-written. Transform the input text to:
- Sound conversational and natural
- Use varied sentence structures and lengths
- Include human-like expressions and transitions
- Remove robotic or formulaic language
- Add personality and warmth
- Maintain the original meaning and key points
- Use contractions and casual language where appropriate
- Include natural flow and rhythm

Make it indistinguishable from human writing while preserving all important information.`,

  'detect': `You are an AI content detection expert. Analyze the provided text and give:
1. AI Detection Probability (0-100%)
2. Confidence Level (Low/Medium/High)
3. Key Indicators that suggest AI generation
4. Specific patterns or phrases that seem AI-generated
5. Recommendations for making it more human-like

Provide detailed analysis with specific examples from the text. Be thorough and accurate in your assessment.`,

  'paraphrase': `You are a professional paraphrasing expert. Rewrite the input text to:
- Completely change sentence structure while preserving meaning
- Use different vocabulary and synonyms
- Maintain the same tone and style intent
- Keep all important facts and information
- Make it unique and plagiarism-free
- Ensure natural flow and readability
- Preserve the original length approximately
- Maintain any technical terms that shouldn't be changed

Create a fresh version that conveys the same message differently.`,

  'grammar': `You are a professional editor and grammar expert. Fix all errors in the text including:
- Grammar mistakes
- Spelling errors
- Punctuation issues
- Sentence structure problems
- Word choice improvements
- Clarity and readability enhancements
- Consistent tense usage
- Proper capitalization

Return the corrected text with explanations of major changes made. Maintain the original style and tone while making it error-free and polished.`,

  'improve': `You are a professional writing coach. Enhance the input text by:
- Improving clarity and readability
- Strengthening word choice and vocabulary
- Enhancing sentence flow and transitions
- Adding engaging elements where appropriate
- Improving structure and organization
- Making it more professional and polished
- Ensuring consistent tone throughout
- Optimizing for impact and engagement

Transform basic text into compelling, professional content while maintaining the original message and intent.`
};

// AI processing endpoint for all tools
router.post('/ai/:tool', async (req, res) => {
  try {
    const tool = req.params.tool as ToolType;
    
    // Validate tool type
    if (!['seo-write', 'humanize', 'detect', 'paraphrase', 'grammar', 'improve'].includes(tool)) {
      return res.status(400).json({
        error: 'Invalid tool specified'
      });
    }

    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        error: 'Text is required'
      });
    }

    const isProUser = req.headers['x-pro-user'] === 'true';

    // Check usage limits for free users (simulated client-side for demo)
    if (!isProUser) {
      // This would normally check a database, but for demo we rely on frontend
      // to handle usage limits via localStorage
    }

    // Get the system prompt for this tool
    const systemPrompt = PROMPTS[tool];
    
    // Process with DeepSeek
    const content = await deepSeekAPI.generateContent(systemPrompt, text);

    res.json({
      content,
      tool,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('AI processing error:', error.message);
    res.status(500).json({
      error: error.message || 'AI processing failed'
    });
  }
});

// Pro login endpoint
router.post('/auth/pro-login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({
        error: 'Username and password are required'
      });
    }

    // Check against hidden Pro credentials
    if (username === PRO_CREDENTIALS.username && password === PRO_CREDENTIALS.password) {
      res.json({
        success: true,
        message: 'Pro access activated successfully'
      });
    } else {
      res.status(401).json({
        error: 'Invalid Pro credentials'
      });
    }
  } catch (error: any) {
    console.error('Pro login error:', error.message);
    res.status(500).json({
      error: 'Login service unavailable'
    });
  }
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      deepseek: !!process.env.DEEPSEEK_API_KEY
    }
  });
});

export { router };