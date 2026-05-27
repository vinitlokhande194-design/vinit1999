const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const cors = require("cors");
const port=5000

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json()); //req.body
app.use(express.urlencoded({ extended: true })); 

// middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
  }));

  //middleware session config
  app.use(session({
    secret: "secret123",
    resave: false,
    saveUninitialized: true
  }));

  //  MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/userdb")
.then(() => console.log("MongoDB Connected"));

app.use("/api", userRoutes);

app.listen(port, () => console.log(`Server running http://localhost:${port}`));