const mysql = require('mysql2');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// HARDCODED CONNECTION FOR STABILITY
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: 'pulseguard_master', // Direct link to master
    port: 3307, // Direct link to your new XAMPP port
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log("[DB] Neural Link established on Port 3307.");
module.exports = pool.promise();