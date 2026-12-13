const dotenv = require("dotenv");
dotenv.config({quiet:true});

const pool = require("./db");
const { answerRequest } = require("./utils/response");

const cors = require("cors");
const express = require("express");
const app = express();


app.use(express.json());
app.use(cors());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/links", require("./routes/links"));

app.get("/:code", async (req, res) => {
    const short_code = req.params?.code ?? "";

    if (!short_code || short_code === "") return answerRequest(res, 400, "Code missing");

    try {
        const [dres] = await pool.query("SELECT id, original_url FROM links WHERE short_code = ?", [short_code]);

        if (!dres[0]) return answerRequest(res, 404, "Code invalid or deleted");

        await pool.query("INSERT INTO clicks (link_id, ip_address, user_agent) VALUES (?, ?, ?)", [dres[0].id, req.ip, req.headers["user-agent"] || null])

        return res.redirect(dres[0].original_url);
    } catch (error) {
        console.error(error);
        return answerRequest(res);
    }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});