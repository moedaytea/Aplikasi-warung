const mysql = require('mysql2/promise');

const dbConfig = {
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'warung',
};

async function testConnection() {
    console.log('Testing connection with config:', dbConfig);
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log('Successfully connected to the database!');
        const [rows] = await connection.execute('SHOW TABLES');
        console.log('Tables in database:', rows);
        await connection.end();
    } catch (error) {
        console.error('Connection failed!');
        console.error('Error Code:', error.code);
        console.error('Error Message:', error.message);
        if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('The database "warung" does not exist.');
        } else if (error.code === 'ECONNREFUSED') {
            console.log('The MySQL server is not running or the port is wrong.');
        }
    }
}

testConnection();
