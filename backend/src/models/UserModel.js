const db = require("../config/database");
const bcrypt = require("bcrypt");

function createTable() {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `);

    createDefaultUser();
}

function createDefaultUser() {

    db.get(
        "SELECT * FROM users WHERE username = ?",
        ["admin"],
        async (err, row) => {

            if (err) {
                console.log(err);
                return;
            }

            if (!row) {

                const hash = await bcrypt.hash("123456", 10);

                db.run(
                    "INSERT INTO users(username,password) VALUES(?,?)",
                    ["admin", hash]
                );

                console.log("Usuário admin criado.");
            }

        }
    );

}

function findUser(username) {

    return new Promise((resolve, reject) => {

        db.get(
            "SELECT * FROM users WHERE username = ?",
            [username],
            (err, row) => {

                if (err) reject(err);

                resolve(row);

            }
        );

    });

}

module.exports = {

    createTable,

    findUser

};