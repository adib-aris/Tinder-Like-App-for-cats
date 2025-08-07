import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const API_URL = "https://cataas.com/cat";
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  const catPics = [];
  for (let index = 0; index < 10; index++) {
    try {
    const result = await axios.get(API_URL);
    catPics.push({id: result.data.id, url: result.data.url});
    } catch (error) {
      res.render("index.ejs", { content: error.response.data});
  }
  }
  res.render("index.ejs", { content: catPics});
});

app.get("/result", async (req, res) => {
  res.redirect("/");
});


app.post("/result", (req, res) => {
  const data = JSON.parse(req.body.picsArray);  
  res.render("result.ejs", { content: data });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});