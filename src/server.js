require('dotenv').config();

const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 3000;

async function startServer() {

    try {

        await pool.query('SELECT NOW()');

        console.log('Database connected successfully.');

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });

    } catch (err) {

        console.error('Unable to connect to PostgreSQL');
        console.error(err);

        process.exit(1);
    }

}

startServer();