
require("dotenv").config();

const { Pool } = require("pg");

const pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false,
        },
    })
    : new Pool({
        user: "brundasatish98",
        host: "localhost",
        database: "ideaforge",
        password: "",
        port: 5432,
    });

module.exports = pool;
