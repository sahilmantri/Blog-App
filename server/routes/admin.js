const express = require('express');
const router = express.Router();
const Post = require('../models/post');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const session = require('express-session');
// const { success } = require('zod');
const z = require('zod');
const jwt = require('jsonwebtoken');
const jwtSecret = process.env.JWT_SECRET;
const adminsLayouts = "../views/layouts/admin";


const middleware = (req,res,next) => {
  const token = req.cookies.token;
  if (token) {
    jwt.verify(token,jwtSecret,(err,decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      req.user = decoded;
      next();
    });
  } else {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

router.get('/admin', async (req, res) => {

  try {
    const locals = {
      title: "Blog App",
      description: "Simple Blog App",
    }
    res.render('admin/index', { locals, layout: adminsLayouts });
  } catch (error) {
    console.log(error);
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const userschema = z.object({
      username: z.string(),
      password: z.string()
    });
    
    const result = userschema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).redirect('/admin/login?error=Invalid input');
    }

    const { username, password } = result.data;
    const user = await User.findOne({ username });

    if (!user) {
      return res.redirect('/admin/login?error=User not found');
    }

    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.redirect('/admin/login?error=Invalid password');
    }

    const token = jwt.sign({ userid: user._id }, jwtSecret, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/dashboard');
  } catch (error) {
    console.error('Login error:', error);
    res.redirect('/admin/login?error=An error occurred');
  }
});

router.post('/admin/register', async (req, res) => {
  try {
    const Player = z.object({
      username: z.string(),
      password: z.string()
    });
    const { data, succcess, error } = Player.safeParse(req.body);
    // console.log("username:" ,username);
    const hashedPassword = await bcrypt.hash(data.password, 10);

    try {
      const user = await User.create({ username: data.username, password: hashedPassword });
      res.status(201).json({ message: 'User Created', user });
    } catch (error) {
      if (error.code === 11000) {
        res.status(409).json({ message: 'User already in use' });
      }
      res.status(500).json({ message: 'Internal server error' })
    }

  } catch (error) {
    console.log(error);
  }
});

router.get('/admin/add-post', middleware, async (req, res) => {
  try {
    const locals = {
      title: "Blog App",
      description: "Simple Blog App",
    }
    res.render('admin/add-post', { locals,layout: adminsLayouts});
  } catch (error) {
    console.log(error);
  }
});

router.post('/admin/add-post', middleware, async (req, res) => {
  try {
     const postSchema = z.object({
      title: z.string(),
      body: z.string(),
      // Remove author from here since we'll set it from the token
    });
    
    const result = postSchema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    // Get user ID from the token (set in the middleware)
    const userId = req.user.userid;

    // Create post with the logged-in user as author
    const post = await Post.create({
      ...result.data,
      author: userId  // Set the author to the logged-in user's ID
    });
    
    res.redirect('/dashboard');
  } catch (error) {
    console.log(error);
  }
});

router.get('/admin/edit-post/:id', middleware, async (req, res) => {
  try {
    
    const data = await Post.findById(req.params.id);
    res.render('admin/edit-post', { data,layout: adminsLayouts});
  } catch (error) {
    console.log(error);
  }
});

router.put('/admin/edit-post/:id', middleware, async (req, res) => {
  try {
    
     await Post.findByIdAndUpdate(req.params.id,{
      title: req.body.title,
      body: req.body.body,
      updatedAt: new Date(),
    });
    // await data.save();
    
    res.redirect(`/dashboard`);
  } catch (error) {
    console.log(error);
  }
});

router.delete('/admin/delete-post/:id', middleware, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.redirect('/dashboard');
  } catch (error) {
    console.log(error);
  }
});
router.get('/dashboard', middleware, async (req, res) => {
  try {
    const locals = {
      title: "Blog App",
      description: "Simple Blog App",
    }
    const data = await Post.find();
    res.render('admin/dashboard', { locals,data,layout: adminsLayouts});
  } catch (error) {
    console.log(error);
  }
});
module.exports = router;

router.get('/admin/logout', middleware, async (req, res) => {
  try {
    res.clearCookie('token');
    // res.json({message: 'Logged out successfully'});
    res.redirect('/');
  } catch (error) {
    console.log(error);
  }
});