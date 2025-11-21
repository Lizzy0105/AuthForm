import jwt from 'jsonwebtoken';
// this is to generate a token for user that logs in
export const generateToken = (userId) =>{
    return jwt.sign({ id: userId}, process.env.JWT_SECRET, {
        expiresIn: "3h",
    });
};
// verify the token of the logeed in user
export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};