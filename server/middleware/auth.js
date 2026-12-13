const { answerRequest } = require("../utils/response");

const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    let authHeader = req.headers.authorization;

    if (!authHeader) return answerRequest(res, 401, "Token missing");

    authHeader = authHeader.split(" ");

    if (authHeader[0] !== "Bearer" || !authHeader[1]) return answerRequest(res, 401, "Token missing");

    try {
        const decodedUser = jwt.verify(authHeader[1], process.env.JWT_SECRET);

        req.user = decodedUser;

        return next();
    } catch (error) {
        return answerRequest(res, 401, "Invalid or expired token");
    };
};

module.exports = authMiddleware;