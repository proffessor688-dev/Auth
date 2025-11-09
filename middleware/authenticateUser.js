const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JWT_SECRET = process.env.JWT_SECRET || "Secret-hai-bhai";

async function authenticateUser(req, res, next) {
  try {
    const token = req.cookies && req.cookies.token;
    if (!token) {
      return res.redirect("/login");
    }

    const payload = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(payload.id).select("-password");
    if (!user) {
      res.clearCookie("token");
      return res.redirect("/login");
    }

    req.user = user;
    res.locals.user = user;

    next();
  } catch (err) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
}

module.exports = authenticateUser;
