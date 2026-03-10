const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const path = require('path');
const fs = require('fs-extra');
const compression = require('compression'); // Add this: npm install compression
const app = express();
const PORT = process.env.PORT || 3000;

// Enable compression for faster loading
app.use(compression());

// Cache static files for better performance
app.use(express.static(path.join(__dirname, 'public'), {
    maxAge: '1d', // Cache for 1 day
    etag: true,
    lastModified: true
}));

// Rest of your server code (copy from server.js)...
// [Copy all your routes and functions from server.js here]

// Error handling
process.on('uncaughtException', (err) => {
    console.log('⚠️ Server error caught:', err.message);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log('========================================');
    console.log('✅ PRODUCTION SERVER RUNNING');
    console.log('========================================');
    console.log(`📍 Local: http://localhost:${PORT}`);
    console.log(`📱 Network: http://${getLocalIP()}:${PORT}`);
    console.log(`📁 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('========================================');
});

// Helper to get local IP
function getLocalIP() {
    const nets = require('os').networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return 'localhost';
}