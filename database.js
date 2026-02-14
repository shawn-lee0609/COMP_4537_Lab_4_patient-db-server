// Database operations module
// Handles all MySQL queries and table management

const mysql = require('mysql2/promise');
const config = require('./config');

// Patient data to insert (from assignment requirements)
const patientData = [
    ['Sara Brown', '1901-01-01'],
    ['John Smith', '1941-01-01'],
    ['Jack Ma', '1961-01-30'],
    ['Elon Musk', '1999-01-01']
];

// SQL query strings stored at the top for easy maintenance
const SQL_QUERIES = {
    showTables: "SHOW TABLES LIKE 'patient'",
    createTable: `
        CREATE TABLE IF NOT EXISTS patient (
            patientId INT(11) PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(100) NOT NULL,
            dateOfBirth DATETIME NOT NULL
        ) ENGINE=InnoDB;
    `,
    insertPatient: 'INSERT INTO patient (name, dateOfBirth) VALUES (?, ?)'
};

// Check if patient table exists
async function tableExists() {
    let connection;
    try {
        connection = await mysql.createConnection(config.adminDB);
        const [rows] = await connection.execute(SQL_QUERIES.showTables);
        return rows.length > 0;
    } catch (error) {
        console.error('Error checking table existence:', error);
        throw error;
    } finally {
        if (connection) await connection.end();
    }
}

// Create patient table with InnoDB engine
async function createTable() {
    let connection;
    try {
        connection = await mysql.createConnection(config.adminDB);
        await connection.execute(SQL_QUERIES.createTable);
        console.log('Table created successfully');
    } catch (error) {
        console.error('Error creating table:', error);
        throw error;
    } finally {
        if (connection) await connection.end();
    }
}

// Insert patient data (uses admin credentials with INSERT privilege)
async function insertPatients() {
    let connection;
    try {
        connection = await mysql.createConnection(config.adminDB); // Only with Admin privilege
        
        let insertedCount = 0;
        
        for (const patient of patientData) {
            await connection.execute(SQL_QUERIES.insertPatient, patient);
            insertedCount++;
        }
        
        return {
            success: true,
            message: `${insertedCount} patients inserted successfully`,
            count: insertedCount
        };
        
    } catch (error) {
        console.error('Error inserting patients:', error);
        throw error;
    } finally {
        if (connection) await connection.end();
    }
}

// Execute SQL query (uses reader credentials with SELECT-only privilege)
// This prevents malicious DELETE, DROP, UPDATE operations
async function executeQuery(sqlQuery) {
    let connection;
    try {
        // Using reader account - only has SELECT permission
        connection = await mysql.createConnection(config.readerDB);
        
        const [rows] = await connection.execute(sqlQuery);
        return rows;
        
    } catch (error) {
        // If user tries DELETE/DROP/UPDATE, MySQL will reject it due to lack of privileges
        console.error('Query execution error:', error.message);
        throw error;
    } finally {
        if (connection) await connection.end();
    }
}

module.exports = {
    tableExists,
    createTable,
    insertPatients,
    executeQuery
};