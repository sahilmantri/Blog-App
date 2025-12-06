const express = require('express');
const router = express.Router();
const Post = require('../models/post');

router.get('', async (req,res) => {
    
    try {
        const locals = {
            title: "Blog App",
            description: "Simple Blog App",
        }

        let perPage = 10;
        let page = parseInt(req.query.page) || 1;
        
        // Ensure page is at least 1
        page = Math.max(1, page);

        const count = await Post.countDocuments();
        const pages = Math.ceil(count / perPage);
        
        // Ensure page doesn't exceed total pages
        page = Math.min(page, pages);
        
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .skip((page - 1) * perPage)
            .limit(perPage);

        let next = page < pages ? page + 1 : null;
        let prev = page > 1 ? page - 1 : null;

        res.render('index', {locals,posts,pages,page,next,prev});
      
    } catch (error) {
        console.log(error);
    }
});

router.get('/post/:id', async (req,res) => {
    try {
        
        let slug = req.params.id;
        
        const post = await Post.findById({_id: slug});
        const locals = {
            title: post.title,
            description: post.body,
        }
        res.render('single-post', {locals,post});
    } catch (error) {
        console.log(error);
    }
});

router.post('/search', async (req,res) => {
    try {
        let search = req.body.search;
        const removeSearch = search.replace(/[^a-zA-Z0-9]/g, '');
        const posts = await Post.find({ 
            $or: [
                { title: { $regex: removeSearch, $options: 'i' } }, { body: { $regex: removeSearch, $options: 'i' } }
            ] });
        const locals = {
            title: posts.title,
            description: posts.body,
        }
        res.render('search', {locals,posts});
    } catch (error) {
        console.log(error);
    }
})

function InsertPostData(req,res){
    Post.insertMany([
        {
      title: "Building APIs with Node.js",
      body: "Learn how to use Node.js to build RESTful APIs using frameworks like Express.js",
      author: "John Doe"
    },
    {
      title: "Deployment of Node.js applications",
      body: "Understand the different ways to deploy your Node.js applications, including on-premises, cloud, and container environments...",
      author: "John Doe"
    },
    {
      title: "Authentication and Authorization in Node.js",
      body: "Learn how to add authentication and authorization to your Node.js web applications using Passport.js or other authentication libraries.",
      author: "John Doe"
    },
    {
      title: "Understand how to work with MongoDB and Mongoose",
      body: "Understand how to work with MongoDB and Mongoose, an Object Data Modeling (ODM) library, in Node.js applications.",
      author: "John Doe"
    },
    {
      title: "build real-time, event-driven applications in Node.js",
      body: "Socket.io: Learn how to use Socket.io to build real-time, event-driven applications in Node.js.",
      author: "John Doe"
    },
    {
      title: "Discover how to use Express.js",
      body: "Discover how to use Express.js, a popular Node.js web framework, to build web applications.",
      author: "John Doe"
    },
    {
      title: "Asynchronous Programming with Node.js",
      body: "Asynchronous Programming with Node.js: Explore the asynchronous nature of Node.js and how it allows for non-blocking I/O operations.",
      author: "John Doe"
    },
    {
      title: "Learn the basics of Node.js and its architecture",
      body: "Learn the basics of Node.js and its architecture, how it works, and why it is popular among developers.",
      author: "John Doe"
    },
    {
      title: "NodeJs Limiting Network Traffic",
      body: "Learn how to limit netowrk traffic.",
      author: "John Doe"
    },
    {
      title: "Learn Morgan - HTTP Request logger for NodeJs",
      body: "Learn Morgan.",
      author: "John Doe"
    },
    ])
}

// InsertPostData();

module.exports = router;
