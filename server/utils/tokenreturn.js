const jwt = require("jsonwebtoken");

const returnTk = (req) => {
    const bearerToken = req.headers.authorization;

    if (!bearerToken) {
        throw new Error("Bearer Token not found");
    }

    const parts = bearerToken.split(" ");
    if (parts[0] !== "Bearer") {
        throw new Error("Bearer Token is required");
    }

    if (!parts[1]) {
        throw new Error("Token not found");
    }

    return parts[1];
};

module.exports = returnTk;
