const fs = require('fs');
const path = require('path');

// Read the template script file
const scriptPath = path.join(__dirname, 'script.template.js');
const outputPath = path.join(__dirname, 'script.js');

// Read template
let scriptContent = fs.readFileSync(scriptPath, 'utf8');

// Get API key from environment variable
const apiKey = process.env.GEMINI_API_KEY || '';

// Replace placeholder with actual API key
scriptContent = scriptContent.replace('{{GEMINI_API_KEY}}', apiKey);

// Write to script.js
fs.writeFileSync(outputPath, scriptContent, 'utf8');

console.log('Build complete! API key injected.');

