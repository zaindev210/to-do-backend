import tasks from "../models/tasks.js";
import { ObjectId } from "mongodb";

export async function getAll(_, res) {
  try {
    const taskData = await tasks.find().sort({
      price: -1,
    });
    res.render("allTasks", { tasks: taskData });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
}
export async function getSingle(req, res) {
  try {
    const taskData = await tasks.findOne({ _id: new ObjectId(req.params.id) });
    res.send(taskData);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
}

export async function tasksData(_, res) {
  try {
    const taskData = await tasks.find();
    res.send(taskData);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
}

export async function addTasks(req, res) {
  try {
    const taskData = req.body;

    const result = await tasks.create(taskData);
    const contentType = req.headers["content-type"];
    const isJsonRequest = contentType === "application/json";

    if (isJsonRequest) {
      return res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: {
          _id: result._id,
          title: result.title,
          description: result.description,
        },
      });
    } else {
      return res.redirect("/v1/tasks");
    }
  } catch (error) {
    if (req.headers.accept === "application/json") {
      return res.status(400).json({ success: false, message: error.message });
    } else {
      console.error("Error adding task:", error);
      return res.redirect("/v1/tasks/new");
    }
  }
}

export function addTask(_, res) {
  res.render("addTasks");
}

export async function deleteTasks(req, res) {
  try {
    const result = await tasks.deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount > 0) {
      res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        _id: req.params.id,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}
export async function updateTasks(req, res) {
  try {
    const updateData = {
      $set: {
        title: req.body.title,
        description: req.body.description,
      },
    };
    const filter = { _id: new ObjectId(req.params.id) };
    const result = await tasks.updateOne(filter, updateData);

    if (result.modifiedCount > 0) {
      res.redirect("/v1/tasks");
    } else if (result.matchedCount === 0) {
      res.status(404).send("Task not found");
    } else {
      res.send("No changes made to the task");
    }
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).send({
      message: "Task Not Updated",
      success: false,
      error: error.message,
    });
  }
}

export async function updateTask(req, res) {
  try {
    const result = await tasks.findOne({ _id: new ObjectId(req.params.id) });

    if (result) {
      res.render("updateTask", { result });
    } else {
      res.status(404).send("Task not found");
    }
  } catch (error) {
    console.error("Error fetching task for update:", error);
    res.status(500).send("Error getting task");
  }
}
