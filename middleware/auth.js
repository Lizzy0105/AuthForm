import { verifyToken} from "../utills/token.js";

export const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token)
        return res
        .status(401)
        .json({success: false, message: "Access denied. No token Provided"});

        try {
            const decoded = verifyToken(token);
            req.user = decoded;
            next();
        } catch (error) {
            res
            .status(403)
            .json({ success: false, message: "Invalid or expired token"});
        }
};
