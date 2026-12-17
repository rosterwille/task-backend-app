const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;
        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }
        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            user: req.user.id,
        });
        return res.status(201).json({ message: "Task created", task });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        return res.status(200).json({ message: "All tasks", tasks });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const updated = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            req.body,
            { new: true }
        );
        if (!updated) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json({ message: "Task updated", task: updated });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const deleted = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });
        if (!deleted) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json({ message: "Task deleted" });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

const exprss = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const{
    createTask,
    getTasks,
    updateTask,
    deleteTask,
} = require("../controllers/taskController");

router.post("/", auth, createTask);
router.get("/", auth, updateTask);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

module.exports = router;