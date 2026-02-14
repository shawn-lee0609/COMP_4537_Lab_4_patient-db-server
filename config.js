// Configuration for database connections and server settings
// MySQL user credentials (created in MySQL Workbench)

const config = {
    // Admin user - has INSERT and CREATE privileges
    adminDB: {
        host: 'localhost',
        user: 'db_admin',
        password: 'admin_password123',  
        database: 'patient_db',
        port: 3307
    },
    
    // Reader user - has SELECT privilege only (read-only)
    // This enforces the Principle of Least Privilege
    readerDB: {
        host: 'localhost',
        user: 'db_reader',
        password: 'reader_password123',  
        database: 'patient_db',
        port: 3307
    },
    
    // Server configuration
    serverPort: 3000,
    
    // CORS configuration - will update with actual Server1 URL later
    allowedOrigin: '*'  
};

module.exports = config;