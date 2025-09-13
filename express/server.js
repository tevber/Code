import express from "express";
import mongoose from "mongoose";
import { userModel } from "./schema/user.schema.js";

const port = 8000;
const app = express();
app.use(express.json());
const saltRounds = 10;

const connectToMongoDB = async () => {
  await mongoose.connect(
    "mongodb+srv://jellowavocado:00001@teb.uosasgx.mongodb.net/"
  );
};

connectToMongoDB();

app.get("/users", async (req, res) => {
  const users = await userModel.find();
  res.json(users);
});

app.post("/sign-up", async (req, res) => {
  const body = req.body;
  const email = body.email;
  const existingUser = await userModel.findOne({ email: email });

  if (existingUser) {
    res.status(400).json({ message: "email already exists" });
  } else {
    const createdUser = await userModel.create({
      email: email,
      userName: body.userName,
      password: body.password,
    });

    res.json(createdUser);
  }
});

app.post("/sign-in", async (req, res) => {
  const body = req.body;
  const email = body.email;
  const password = body.password;
  const hashedPassword = await hash(body.password, saltRounds);
  const userName = body.userName;
  const existingUser = await userModel.findOne({
    email: email,
    password: password,
    userName: userName,
  });
  const isSame = await compare(originalPassword, hashedPassword);
  if (existingUser) {
    console.log(existingUser, isSame);
  } else {
    console.log("no user found", isSame);
  }
});

app.listen(port, () => {
  console.log("server is running on http://localhost:" + port);
});
