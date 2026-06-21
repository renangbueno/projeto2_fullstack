const db = require("../config/database");

function createTable() {
    db.run(`
        CREATE TABLE IF NOT EXISTS ages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            count INTEGER NOT NULL
        )
    `);
}

function insert(name, age, count) {
    return new Promise((resolve, reject) => {
        db.run(
            "INSERT INTO ages(name, age, count) VALUES (?, ?, ?)",
            [name, age, count],
            function (err) {
                if (err) return reject(err);

                resolve({
                    id: this.lastID,
                    name,
                    age,
                    count
                });
            }
        );
    });
}

function findByName(name) {
    return new Promise((resolve, reject) => {
        db.all(
            "SELECT * FROM ages WHERE name LIKE ?",
            [`%${name}%`],
            (err, rows) => {
                if (err) return reject(err);

                resolve(rows);
            }
        );
    });
}

module.exports = {
    createTable,
    insert,
    findByName
};