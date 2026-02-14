// Configuration for database connections and server settings
// Railway MySQL credentials with environment variables

const config = {
    // Admin user - has INSERT and CREATE privileges
    adminDB: {
        host: process.env.MYSQLHOST || 'localhost',
        user: process.env.DB_ADMIN_USER || 'db_admin',
        password: process.env.DB_ADMIN_PASSWORD || 'admin_password123',  
        database: process.env.MYSQLDATABASE || 'patient_db',
        port: parseInt(process.env.MYSQLPORT) || 3307
    },
    
    // Reader user - has SELECT privilege only (read-only)
    // This enforces the Principle of Least Privilege
    readerDB: {
        host: process.env.MYSQLHOST || 'localhost',
        user: process.env.DB_READER_USER || 'db_reader',
        password: process.env.DB_READER_PASSWORD || 'reader_password123',  
        database: process.env.MYSQLDATABASE || 'patient_db',
        port: parseInt(process.env.MYSQLPORT) || 3307
    },
    
    // Server configuration
    serverPort: process.env.PORT || 3000,
    
    // CORS configuration
    allowedOrigin: process.env.ALLOWED_ORIGIN || '*'  
};

module.exports = config;