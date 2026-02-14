// HTTP Server without Express (as per assignment requirements)
// Handles POST requests for data insertion and GET requests for SQL queries

const http = require('http');
const url = require('url');
const config = require('./config');
const db = require('./database');

// Create HTTP server
const server = http.createServer(async (req, res) => {
    
    // CORS headers - allow cross-origin requests from Server1
    res.setHeader('Access-Control-Allow-Origin', config.allowedOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    
    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Parse URL
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    console.log(`${req.method} ${pathname}`);
    
    try {
        // Route 1: POST /api/v1/insert - Insert patient data
        if (req.method === 'POST' && pathname === '/api/v1/insert') {
            
            // Check if table exists, create if not
            const exists = await db.tableExists();
            if (!exists) {
                console.log('Table does not exist, creating...');
                await db.createTable();
            }
            
            // Insert patients
            const result = await db.insertPatients();
            
            res.writeHead(200);
            res.end(JSON.stringify(result));
        }
        
        // Route 2: GET /api/v1/sql/{query} - Execute SQL query
        else if (req.method === 'GET' && pathname.startsWith('/api/v1/sql/')) {
            
            // Extract SQL query from URL
            const sqlQuery = decodeURIComponent(pathname.replace('/api/v1/sql/', ''));
            
            console.log('Executing query:', sqlQuery);
            
            // Execute query with read-only user (security enforced at DB level)
            const results = await db.executeQuery(sqlQuery);
            
            res.writeHead(200);
            res.end(JSON.stringify(results));
        }
        
        // Route not found
        else {
            res.writeHead(404);
            res.end(JSON.stringify({ 
                error: 'Not Found',
                message: 'Valid endpoints: POST /api/v1/insert or GET /api/v1/sql/{query}'
            }));
        }
        
    } catch (error) {
        // Error handling
        console.error('Server error:', error.message);
        
        res.writeHead(500);
        res.end(JSON.stringify({ 
            error: 'Internal Server Error',
            message: error.message 
        }));
    }
});

// Start server
server.listen(config.serverPort, () => {
    console.log(`Server running on http://localhost:${config.serverPort}`);
    console.log('API Endpoints:');
    console.log(`  POST http://localhost:${config.serverPort}/api/v1/insert`);
    console.log(`  GET  http://localhost:${config.serverPort}/api/v1/sql/{your-query}`);
});