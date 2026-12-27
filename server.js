import express from "express";
import addRouter from "./src/routes/Add.js";
import subRouter from "./src/routes/Subtract.js";
import mulRouter from "./src/routes/Multiplication.js";
import divRouter from "./src/routes/Division.js";

const app = express();

app.use(express.json());

app.use("/Add", addRouter);
app.use("/Subtract", subRouter);
app.use("/Multiply", mulRouter);
app.use("/Divide", divRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});