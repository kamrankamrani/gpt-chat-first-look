const OPENAI_KEY = "";

const path = require("path");
const express = require("express");
const cors = require("cors");
const app = express();

const { Configuration, OpenAIApi } = require("openai");

// Initialize OpenAI client
const configuration = new Configuration({
  apiKey: OPENAI_KEY,
});
const openai = new OpenAIApi(configuration);

app.use(express.json()); // parse JSON requests
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  const body = req.body;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify(body),
  });
  res.json(await response.json());
});

app.post("/api/general", async (req, res) => {
  const completion = await openai.createChatCompletion({
    messages: [{ role: "user", content: req.body.prompt }],
    model: "gpt-4",
  });
  res.json(completion.data.choices[0].message.content);
});

app.post("/api/image", async (req, res) => {});

app.post("/api/recipe", async (req, res) => {});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
