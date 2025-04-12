const express = require("express");
const crypto = require("crypto");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json()); 

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const sendMessage = async (username, message) => {
  const deviceId = crypto.randomBytes(21).toString("hex");
  const url = "https://ngl.link/api/submit";

  const headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "*/*",
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "X-Requested-With": "XMLHttpRequest",
    "Referer": `https://ngl.link/${username}`,
    "Origin": "https://ngl.link",
  };

  const body = `username=${username}&question=${encodeURIComponent(message)}&deviceId=${deviceId}&gameSlug=&referrer=`;

  const response = await fetch(url, {
    method: "POST",
    headers,
    body,
  });

  return response.status === 200;
};

const DEFAULT_MESSAGES = [
  "Hey, just testing this!",
  "You're awesome!",
  "How are you?",
  "This is a default message",
];

app.post("/:username", async (req, res) => {
  const username = req.params.username?.replace(/^https:\/\/ngl\.link\//, "").trim();
  const messages = Array.isArray(req.body?.messages) && req.body.messages.length > 0
    ? req.body.messages
    : DEFAULT_MESSAGES;

  if (!username) {
    return res.status(400).json({ error: "Username or link required in URL" });
  }

  console.log(`📬 Sending ${messages.length} messages to ${username}...`);

  const results = [];
  for (let msg of messages) {
    const success = await sendMessage(username, msg);
    results.push({ message: msg, success });
    await sleep(2500 + Math.random() * 1000); 
  }

  res.json({ sent: results.length, results });
});

app.listen(PORT, () => {
  console.log(`🔥 Server is running at http://localhost:${PORT}`);
});
