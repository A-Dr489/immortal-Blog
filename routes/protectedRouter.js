const { Router } = require("express");
const protectedRouter = Router();
const protectedController = require('../control/protectedController.js');
const { authenticateUser } = require("../utils/middlewares.js");

protectedRouter.get("/profile", authenticateUser, protectedController.getProfile);
protectedRouter.get('/mypost', authenticateUser, protectedController.getPosts);
protectedRouter.post('/create', authenticateUser, protectedController.postPosts);
protectedRouter.get("/blogs", protectedController.getAllPosts);
protectedRouter.delete("/mypost/delete/:id", authenticateUser, protectedController.deletePost);
protectedRouter.get("/blogs/:id", protectedController.getBlog);
protectedRouter.post("/comment/:id", authenticateUser, protectedController.postComment);
module.exports = protectedRouter;