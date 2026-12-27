import express from "express";

const router = express.Router();

const MAX_COUNT = 123;
const LIMIT = 2**10;

router.post("/", (req, res)=> {
    const { numbers} = req.body ?? {};
    if (!Array.isArray(numbers) || numbers.length < 2 || numbers.length > MAX_COUNT) {
        return res.status(400).json({
            error : "Invalid input. Enter an array of numbers with at least 2 and at most 123 elements."
        })
    }

    const allValid = numbers.every(
    (n) => Number.isFinite(n) && Math.abs(n) <= LIMIT);

    if (!allValid) {
        return res.status(400).json({
            error : `Invalid input. All values must be under ${LIMIT} and finite numbers.`
        })
    }

    const sub = numbers.reduce((acc, n) => acc - n);

    res.json({ result: sub });
    console.log("Subtraction of numbers:", sub);
});

export default router;