const db = require('../src/db');
const fs = require('fs');
const path = require('path');

async function initializeDatabase() {
    try {
        // Read the SQL file you created earlier
        const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

        // MySQL2 doesn't support multiple statements by default for security.
        // We split by semicolon or enable 'multipleStatements: true' in the pool.
        const statements = sql.split(/;\s*$/m);

        for (const statement of statements) {
            if (statement.trim()) {
                await db.query(statement);
            }
        }

        console.log("✅ Database tables initialized successfully.");
        process.exit(0);
    } catch (err) {
        console.error("❌ Error initializing database:", err);
        process.exit(1);
    }
}

initializeDatabase();