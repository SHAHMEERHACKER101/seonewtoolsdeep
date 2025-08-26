const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration
app.use(cors({
  origin: ['http://localhost:5000', 'http://localhost:3000', 'https://*.replit.app', 'https://*.replit.dev'],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Import and use routes (will be converted to JS via build process)
const { router } = require('./routes.js');
app.use('/api', router);

// Serve static files in production
app.use(express.static(path.join(__dirname, '../dist')));

// Handle SPA routing
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 NexusRank Pro server running on port ${PORT}`);
  console.log(`🔑 DeepSeek API configured: ${!!process.env.DEEPSEEK_API_KEY}`);
});