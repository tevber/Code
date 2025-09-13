import express from "express";
import mongoose from "mongoose";
import { dataModel } from "./schema/user.schema.js";
import cors from "cors";

const port = 5000;
const app = express();
app.use(cors());
app.use(express.json());

const connectToMongoDB = async () => {
  await mongoose.connect(
    "mongodb+srv://jellowavocado:00001@teb.uosasgx.mongodb.net/?retryWrites=true&w=majority&appName=teb"
  );
};

connectToMongoDB();

app.get("/todo", async (req, res) => {
  const task = await dataModel.find();
  res.json(task);
});

app.post("/", async (req, res) => {
  const body = req.body;
  const isDone = body.isDone;
  const taskName = body.name;

  const createdTask = await dataModel.create({
    task: taskName,
    isDone: isDone,
  });
  res.json(createdTask);
});

app.listen(port, () => {
  console.log("server is running on http://localhost:" + port);
});
