const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware.js");
const Todo = require("../models/Todo.js");

router.post("/", auth, async (req, res) => {
  try {
    const todo = new Todo({
      title: req.body.title,
      userId: req.user.id,
    });
    await todo.save();
    res.json(todo);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const todo = await Todo.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(todo);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    
    let todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ msg: "Todo not found" });
    }

    if (todo.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

   
    const { title, completed } = req.body;

    
    todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id }, 
      { $set: { title, completed } },              
      { new: true }
    );

    res.json(todo);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

router.delete('/:id',auth, async (req,res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if(!todo) res.status(404).json({message : 'Todo not found'});
        if (todo.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
        await todo.deleteOne();
       res.json({ msg: 'Todo removed' });
  } catch (err) { 
    console.log(err)
    res.status(500).send('Server error'); 
}
});


module.exports = router;
