const db = require("../storage/query.js");

exports.getProfile = async (req, res) => {
    try{
        const rows = await db.getUserById(req.user.userid);
        if(rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({user: rows[0]})
    } catch(e) {
        console.log("Server Error (getProfile): " + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.getPosts = async (req, res) => {
    try{
        const rows = await db.getPostsByUserId(req.user.userid);
        if(rows.length === 0) {
            return res.status(404).json({ message: "Posts not found" });
        }

        res.json({ posts: rows });
    } catch(e) {
        console.log("Server Error: (getPosts)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.postPosts = async (req, res) => {
    try {
        const { title , body } = req.body;
        await db.addPost(req.user.userid, title, body);
        res.json({message: "Done!"});
    } catch(e) {
        console.log("Server Error: (getPosts)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.getAllPosts = async (req, res) => {
    try{
        const rows = await db.getPosts();
        if(rows.length === 0) {
            return res.status(404).json({ message: "Posts not found" });
        }

        res.json({blogs: rows});
    } catch(e) {
        console.log("Server Error: (getAllPosts)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.deletePost = async (req, res) => {
    try{
        const postid = req.params.id;
        const rows = await db.deletePost(postid, req.user.userid);

        if(rows.length === 0) {
            return res.status(403).json({message: "Post not found or Unauthorized"});
        }

        res.json({message: "Deleted"});
    } catch(e) {
        console.log("Server Error: (deletePost)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.getBlog = async (req, res) => {
    try {
        const postid = req.params.id;
        const post = await db.getPostById(postid);
        const comments = await db.getCommentsByPostid(postid);

        if(post.length === 0) {
            return res.status(404).json({message: "Post not found"});
        }

        res.json({post: post[0], comments: comments});
    } catch(e) {
        console.log("Server Error: (getBlog)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.postComment = async (req, res) => {
    try{
        const { msg } = req.body;
        const postid = req.params.id;

        await db.addComment(req.user.userid, postid, msg);
        res.json({message: "Done!"})
    } catch(e) {
        console.log("Server Error: (addComment)" + e);
        res.status(500).json({message: "Internal Server Error"});
    }
}