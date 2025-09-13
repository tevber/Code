import express from "express";
import mongoose from "mongoose";
import { userModel } from "./schema/user.schema.js";
import { postModel } from "./schema/post.schema.js";
import { hash, compare } from "bcrypt";
import cors from "cors";

const port = 4000;
const app = express();
app.use(express.json());
app.use(cors());

const connectToMongoDB = async () => {
  await mongoose.connect(
    "mongodb+srv://jellowavocado:00001@teb.uosasgx.mongodb.net/?retryWrites=true&w=majority&appName=teb"
  );
};

connectToMongoDB();

app.get("/", async (req, res) => {
  const users = userModel.find();
  res.json(users);
});

app.post("/user", async (req, res) => {
  const body = req.body;

  const { password } = body;
  const saltRounds = 10;
  const hashedPassword = await hash(password, saltRounds);

  const isExisting = await userModel.findOne({
    email,
  });

  if (isExisting) {
    res.status(400).json({ message: "email exists use another YOU LOSER" });
  } else {
    const createdUser = await userModel.create({
      userName: body.userName,
      fullName: body.fullName,
      email: body.email,
      password: hashedPassword,
      bio: body.bio,
    });
    res.json(createdUser);
  }
});

app.post("/login", async (req, res) => {
  const body = req.body;
  const { password, userName, email } = body;
  const user = await userModel.findOne({
    email,
  });

  if (user) {
    const hashedPassword = user.password;
    const isValid = await compare(password, hashedPassword);
    if (isValid) {
      res.json(user);
    } else {
      res.status(404).json({ messsage: "password is incerrecto" });
    }
  } else {
    res.status(404).json({ messsage: "little loser should register" });
  }
});

app.post("/post", async (req, res) => {
  const body = req.body;
  const { userId, images, caption } = body;
  const createdPost = await postModel.create({
    userId,
    caption,
    images,
  });

  res.status(200).json(createdPost);
});

app.get("posts/:userId", async (req, res) => {
  const params = req.params;
  const { userId } = params;

  const posts = await postModel
    .find({
      userId: userId,
    })
    .populate("userId");

  res.status(200).json(posts);
});

app.listen(port, () => {
  console.log("server is running on http://localhost:" + port);
});
