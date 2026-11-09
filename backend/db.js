const { Pool } = require("pg");

const pool = new Pool({
    user: "brundasatish98",
    host: "localhost",
    database: "ideaforge",
    password: "",
    port: 5432,
});

module.exports = pool;