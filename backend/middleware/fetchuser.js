var jwt = require("jsonwebtoken");
const JWT_SECRET = 'shazia$beinglazy';

const fetchuser = (req, res, next) => {
    //  Get user from jwt token and add id to req object 
    const token = req.header("auth-Token");
    if (!token) {
        res.status(401).send({ error: "please authenticate using valid token" });
    }
    try {
        const data = jwt.verify(token, JWT_SECRET)
        req.user = data.user;
        next();
    } catch (error) {
        res.status(401).send({ error: "please authenticate using valid token" });
    }

}

module.exports = fetchuser;