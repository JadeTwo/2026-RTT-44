import express from 'express'

const router = express.Router();

import User from '../models/User.js'
import { signToken } from '../utils/auth.js'

import { authMiddleware } from '../utils/auth.js';

// GET /api/users - Verify the token and send back basic user info
router.get('/', authMiddleware, async (req, res) => {
  try {
    // taking the token payload with user info and sending it back
    res.status(200).json(req.user)
  } catch (e) {
    res.status(400).json({ message: e.message })
  }
})

 
// POST /api/users/register - Create a new user
router.post('/register', async (req, res) => {
  try {
    const user = await User.create(req.body);
    const token = signToken(user);
    // removing the password (only expose the username and email)
    const data = {
      username: user.username,
      email: user.email
    }
    res.status(201).json({ token, user: data });
  } catch (err) {
    res.status(400).json(err);
  }
});
 
// POST /api/users/login - Authenticate a user and return a token
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
 
  if (!user) {
    return res.status(400).json({ message: "Can't find this user" });
  }
 
  const correctPw = await user.isCorrectPassword(req.body.password);
 
  if (!correctPw) {
    return res.status(400).json({ message: 'Wrong password!' });
  }
 
  const token = signToken(user);

  const data = {
      username: user.username,
      email: user.email
  }
  res.json({ token, user: data });
});
 
export default router