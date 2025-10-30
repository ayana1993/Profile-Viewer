import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname + "/public")));

const users = [
  {
    id: 1,
    name: "Ayana V A",
    age: 102,
    city: "Kochi",
    skills: ["HTML", "CSS", "JavaScript", "Node.js"],
    bio: "A passionate web developer who loves creating interactive apps.",
  },
  {
    id: 2,
    name: "Ravi Kumar",
    age: 99,
    city: "Bangalore",
    skills: ["Python", "Django", "Machine Learning"],
    bio: "Tech enthusiast and AI learner.",
  },
  {
    id: 3,
    name: "Sneha Das",
    age: 120,
    city: "Chennai",
    skills: ["UI/UX Design", "Figma", "React"],
    bio: "Design lover who enjoys making clean user interfaces.",
  },
];

app.get("/", (req, res) => {
  res.render("home.ejs", { users });
});

app.get("/profile/:id", (req, res) => {
  const userId = req.params.id;
  const user = users.find((u) => u.id == req.params.id);

  if (!user) {
    return res.status(404).render("notfound.ejs", { id: userId });
  }

  res.render("profile.ejs", { user });
});
app.get("/add", (req, res) => {
  res.render("add.ejs");
});

app.post("/add", (req, res) => {
  // const { id, name, age, city, skills, bio } = req.body;
  // const newUser = {
  //   id: users.length + 1,
  //   name,
  //   age: parseInt(age),
  //   city,
  //   skills: skills.split(",").map((s) => s.trim()),
  //   bio,
  // };
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age,
    city: req.body.city,
    skills: req.body.skills.split(",").map((s) => s.trim()),
    bio: req.body.bio,
  };
  users.push(newUser);

  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return renderWithLayout(res, "notfound", { id: userId });
  }

  res.render("edit.ejs", { user });
});

app.post("/edit/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.render("notfound.ejs", { id: userId });
  }

  const { name, age, city, skills, bio } = req.body;

  user.name = name;
  user.age = parseInt(age);
  user.city = city;
  user.skills = skills.split(",").map((s) => s.trim());
  user.bio = bio;

  res.redirect(`/profile/${user.id}`);
});

app.get("/delete/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return res.render("notfound.ejs", { id: userId });
  }

  users.splice(index, 1); // Remove user
  res.redirect("/");
});

app.listen(port, (req, res) => {
  console.log(`Listening at ${port}`);
});
