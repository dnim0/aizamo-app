const express = require('express');
const path = require('path');
const prerender = require('prerender-node');

const app = express();
const port = process.env.PORT || 3000;

// Configure prerender with your token
prerender.set('prerenderToken', process.env.PRERENDER_TOKEN);

// Define AI crawler user agents
const aiCrawlers = [
  'gptbot',
  'chatgpt-user',
  'openai/chatgpt', 
  'anthropic/claude',
  'anthropic-ai',
  'google-extended',
  'googleother',
  'perplexitybot',
  'perplexity',
  'cohere-ai',
  'ccbot',
  'diffbot',
  'airesearchbot'
];

// Custom bot detection that includes AI crawlers
prerender.set('shouldPrerenderFn', function(req) {
  const userAgent = req.get('User-Agent') || '';
  
  // Check for AI crawlers
  const isAICrawler = aiCrawlers.some(bot => 
    userAgent.toLowerCase().includes(bot.toLowerCase())
  );
  
  // Check for standard search bots
  const isSearchBot = prerender.shouldShowPrerenderedPage(req);
  
  return isSearchBot || isAICrawler;
});

// Use prerender middleware
app.use(prerender);

// Serve static files from React build
app.use(express.static(path.join(__dirname, 'build')));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});