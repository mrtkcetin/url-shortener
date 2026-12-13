const authMiddleware    = require("../middleware/auth");

const pool = require("../db");
const { answerRequest } = require("../utils/response");

const { Router } = require("express");
const router = Router();

const crypto = require("crypto");

router.use(authMiddleware);

router.get("/", async (req, res) => {
    try {
        const [dres] = await pool.query("SELECT l.id, l.original_url, l.short_code, l.created_at, COUNT(c.id) AS click_count FROM links l LEFT JOIN clicks c ON l.id = c.link_id WHERE l.user_id = ? GROUP BY l.id ORDER BY l.created_at DESC", [req.user.id]);
        return answerRequest(res, 200, dres);
    } catch (error) {
        console.error(error);
        return answerRequest(res);
    };
});

router.post("/", async (req, res) => {
    let original_url = req.body?.original_url ?? "";

    if (!original_url) return answerRequest(res, 400, "Link missing");

    let parsed;

    try {
        parsed = new URL(original_url);
    } catch (error) {
        return answerRequest(res, 400, "Invalid URL");
    };
    
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return answerRequest(res, 400, "Invalid link protocol");

    if (!parsed.hostname) return answerRequest(res, 400, "Invalid hostname");

    try {
        const short_code = crypto.randomBytes(4).toString("base64url").slice(0, 6);

        const [dres] = await pool.query("INSERT INTO links (user_id, original_url, short_code) VALUES (?, ?, ?)", [req.user.id, parsed.href, short_code]);
        return answerRequest(res, 201, {"id":dres.insertId, "short_code":short_code});

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") return answerRequest(res, 409, "An error occurred when creating link");
        console.error(error);
        return answerRequest(res);
    };
});

router.delete("/:id", async (req, res) => {

    const id = req.params?.id ?? 0;

    if (!id || !/^[1-9][0-9]*$/.test(id)) return answerRequest(res, 400, "Invalid link ID");

    try {
        const [dres] = await pool.query("DELETE FROM links WHERE id = ? AND user_id = ?", [id, req.user.id]);

        if (dres.affectedRows === 0) return answerRequest(res, 404, "Link not found");

        return answerRequest(res, 200, "Link deleted");
    } catch (error) {
        console.error(error);
        return answerRequest(res);
    };
});

module.exports = router;