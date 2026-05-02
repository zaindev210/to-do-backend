import { expect } from "chai";
import axios from "axios";
import Task from "../../src/models/tasks.js";
import dbConnection from "../../src/config/dbConfig.js";

describe("Todo Test Suite", () => {
  before(async function () {
    await dbConnection();
    const testTask = new Task({
      title: "Test Task",
      description: "This is a test task",
    });
    this.todoData = await testTask.save();
  });

  after(() => {
    process.exit(0);
  });

  describe("get-todos", function () {
    it("It should return all tasks", async function () {
      const res = await axios.get("http://localhost:9000/v1/tasks-api");
      const data = res.data;

      expect(data[0].title).to.be.string;
      expect(data[0].description).to.be.string;
      expect(res.status).to.be.equal(200);
      expect(res.data[0]).to.not.be.null;
    });
  });

  describe("create-todos", function () {
    it("It should create todo tasks", async function () {
      const newTask = {
        title: "Test Task",
        description: "This is a test task",
      };

      const res = await axios.post(
        "http://localhost:9000/v1/add?format=json",
        newTask,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        },
      );
      const data = res.data;

      expect(data.data.title).to.be.equal(newTask.title);
      expect(data.data.description).to.be.equal(newTask.description);
      expect(res.status).to.be.equal(201);
      expect(data).to.not.be.null;
    });

    it("should redirect for browser requests", async () => {
      const newTask = {
        title: "Test Task",
        description: "This is a test task",
      };
      const response = await axios.post(
        "http://localhost:9000/v1/add",
        newTask,
      );

      expect(response.status).to.be.equal(201);
      expect(response).to.not.be.null;
    });
  });

  describe("Update todos", function () {
    it("It should update todo task", async function () {
      const updateData = {
        title: "Test task",
        description: this.todoData.description || "This is a test task",
      };
      const res = await axios.post(
        `http://localhost:9000/v1/update/${this.todoData._id}`,
        updateData,
      );
      const result = await axios.get("http://localhost:9000/v1/tasks-api");
      const updatedData = result.data[0];

      expect(updatedData.title).to.equal(updateData.title);
      expect(updatedData.description).to.equal(updateData.description);
      expect(res.status).to.be.equal(200);
    });
  });

  describe("delete testing", function () {
    it("It should delete todo task", async function () {
      let id = this.todoData._id;
      const delRes = await axios.delete(
        `http://localhost:9000/v1/delete/${id}`,
      );

      expect(delRes.status).to.be.equal(200);
      expect(delRes.data.success).to.be.true;
      expect(delRes.data.message).to.include("deleted");

      let verifyDeleted = await Task.findById(id);
      expect(verifyDeleted).to.be.null;
    });
  });
});
