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

    const hasZeroDivisor = numbers.slice(1).some((n) => n === 0);

    if (hasZeroDivisor) {
        res.json({ result: "Infinity" });
    }

    if (!allValid) {
        return res.status(400).json({
            error : `Invalid input. All values must be under ${LIMIT} and finite numbers.`
        })
    }

    const div = numbers.reduce((acc, n) => acc / n);

    res.json({ result: div });
    console.log("Division of numbers:", div);
});

export default router;