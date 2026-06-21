const express = require("express");
const { body, validationResult } = require("express-validator");
const NodeCache = require("node-cache");

const cache = new NodeCache({
    stdTTL: 60
});
const AgeModel = require("../models/AgeModel");
const auth = require("../middlewares/auth");

const router = express.Router();

router.get("/ages", auth, async (req, res) => {

    const name = req.query.name || "";

    const cacheKey = `ages_${name}`;

    const cached = cache.get(cacheKey);

    if (cached) {

        return res.json(cached);

    }

    const result = await AgeModel.findByName(name);

    cache.set(cacheKey, result);

    res.json(result);

});

router.post(

    "/ages",

    auth,

    body("name").notEmpty().withMessage("Nome obrigatório"),

    body("age").isNumeric().withMessage("Idade inválida"),

    body("count").isNumeric().withMessage("Count inválido"),

    async (req, res) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });

        }

        const { name, age, count } = req.body;

        const result = await AgeModel.insert(name, age, count);

        cache.flushAll();

        res.status(201).json(result);

    }

);

module.exports = router;