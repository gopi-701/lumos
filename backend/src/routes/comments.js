const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// Add a comment to a post (or reply to a comment)
router.post('/', async (req, res) => {
  try {
    const comment = new Comment({
      text: req.body.text,
      postId: req.body.postId,
      parentCommentId: req.body.parentCommentId || null,
    });
    const savedComment = await comment.save();
    res.json(savedComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all comments for a post (returned as a nested tree)
router.get('/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 });
    
    // Function to build the tree
    const buildCommentTree = (comments) => {
      const commentMap = {};
      const roots = [];

      // Initialize map
      comments.forEach(comment => {
        commentMap[comment._id] = { ...comment._doc, children: [] };
      });

      // Build tree
      comments.forEach(comment => {
        if (comment.parentCommentId) {
          if (commentMap[comment.parentCommentId]) {
            commentMap[comment.parentCommentId].children.push(commentMap[comment._id]);
          }
        } else {
          roots.push(commentMap[comment._id]);
        }
      });

      return roots;
    };

    const commentTree = buildCommentTree(comments);
    res.json(commentTree);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
