require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require('cookie-parser');
const corsOption = {origin: [process.env.ORIGIN], credentials: true}    //accepts using cookies
const authRouter = require("./routes/authRouter.js");
const protectedRouter = require("./routes/protectedRouter.js");

app.use(cors(corsOption));
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRouter);
app.use('/protect', protectedRouter);

const PORT = Number(process.env.PORT);
app.listen(PORT, () => {
    console.log("Server Connected to Port: " + PORT);
});