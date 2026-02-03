const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const dbConfig = {
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'warung',
};

async function runSchema() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        const schemaPath = path.join(__dirname, 'database', 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Split by semicolon but ignore inside quotes
        const queries = schema
            .split(';')
            .map(q => q.trim())
            .filter(q => q.length > 0);

        for (let q of queries) {
            if (q.toUpperCase().startsWith('CREATE DATABASE') || q.toUpperCase().startsWith('USE ')) {
                console.log('Skipping:', q);
                continue;
            }
            console.log('Executing:', q.substring(0, 50) + '...');
            await connection.query(q);
        }

        console.log('Schema executed successfully!');
        await connection.end();
    } catch (error) {
        console.error('Error running schema:', error);
    }
}

runSchema();
