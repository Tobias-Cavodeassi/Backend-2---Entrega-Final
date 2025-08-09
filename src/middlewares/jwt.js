import jwt from 'jsonwebtoken';

export const currentToken = (req, res, next) => {
    const authHeader = req.headers?.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: `No hay token / usuario autenticado` });
    }

    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "CoderCoder123");
        req.user = decoded.user;
        next();
    } catch (error) {
        return res.status(401).json({ error: error.message });
    }
};