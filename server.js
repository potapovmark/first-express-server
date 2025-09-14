const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to my Express server!",
    timestamp: new Date(),
    version: "1.0.0"
  });
});

// About route
app.get('/about', (req, res) => {
  res.json({
    name: "My Express API",
    description: "Learning Express.js",
    nodeVersion: process.version,
    expressVersion: require('express/package.json').version
  });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date(),
    memory: process.memoryUsage()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested resource was not found",
    path: req.path
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
