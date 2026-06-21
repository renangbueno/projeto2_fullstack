const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const UserModel = require("../models/UserModel");

const router = express.Router();

router.post("/login", async (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {

        return res.status(400).json({

            message: "Preencha usuário e senha."

        });

    }

    const user = await UserModel.findUser(username);

    if (!user) {

        return res.status(401).json({

            message: "Usuário inválido."

        });

    }

    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {

        return res.status(401).json({

            message: "Senha incorreta."

        });

    }

    const token = jwt.sign(

        {

            id: user.id,

            username: user.username

        },

        process.env.JWT_SECRET,

        {

            expiresIn: "1h"

        }

    );

    res.json({

        token

    });

});

module.exports = router;