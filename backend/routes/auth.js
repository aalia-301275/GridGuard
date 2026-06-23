require('dotenv').config();
const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { supabase } = require('../db');

const router = express.Router();

// Middleware rule to secure other routes (verifies if a user is logged in)
function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'No token provided' });
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// 1. REGISTER NEW USER
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: 'All fields required' });
  if (password.length < 6)
    return res.status(400).json({ error: 'Password must be at least 6 characters' });

  try {
    // Look up if user already exists in Supabase
    const { data: existing } = await supabase
      .from('gridguard_users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existing)
      return res.status(409).json({ error: 'An account with this email already exists' });

    // Encrypt the password and save to the cloud
    const hashed = await bcrypt.hash(password, 10);
    await supabase
      .from('gridguard_users')
      .insert([{ name, email, password: hashed }]);

    res.status(201).json({ message: 'Account created successfully' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// 2. USER LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email and password required' });

  try {
    // Fetch the user data from Supabase
    const { data: user } = await supabase
      .from('gridguard_users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (!user)
      return res.status(401).json({ error: 'No account found with that email' });

    // Compare encrypted text password with stored hash
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ error: 'Incorrect password' });

    // Generate a secure JWT session token valid for 7 days
    const token = jwt.sign(
      { userId: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// 3. GET CURRENT PROFILE DATA
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: { name: req.user.name, email: req.user.email } });
});

module.exports = { router, requireAuth };