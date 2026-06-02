const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ─── Generate JWT ─────────────────────────────────────────────────────────
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

const sendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
    },
  });
};

// ─── Register ─────────────────────────────────────────────────────────────
// POST /api/auth/register
// ✅ Naya — next add karo har function mein
exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(400).json({
        error:
          exists.email === email
            ? "Email already in use"
            : "Username already taken",
      });
    }

    const user = await User.create({ username, email, password });
    sendToken(user, 201, res);
  } catch (err) {
    next(err); // ✅ Express 5 mein yeh zaroori hai
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    sendToken(user, 200, res);
  } catch (err) {
    next(err); // ✅
  }
};

exports.getMe = async (req, res, next) => {
  try {
    res.json({
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
      avatar: req.user.avatar,
    });
  } catch (err) {
    next(err);
  }
};
