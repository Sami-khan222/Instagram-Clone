import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Attaches req.user if a valid token is present, but never blocks the request
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.cookies?.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user) req.user = user;
  } catch (error) {
    // ignore invalid token for optional auth
  }

  next();
};

export default optionalAuth;
