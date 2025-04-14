# 📬 NGL Message Sender Service

This is a simple Express.js server that sends anonymous messages to NGL profiles. It supports sending custom messages or falls back to default messages. A built-in delay is used to simulate human-like timing.

---

## 🚀 Features

- Send anonymous messages to any NGL profile
- Accepts custom messages via API
- Fallback to default messages if none provided
- Adds random delay between messages to reduce detection risk

---

## 📦 Installation

```bash
git clone https://github.com/dotandev/sparm.git
cd ngl-message-sender
npm install

```


### ▶️ Run the app

```bash
npm run start
```


```json

# POST /:username or /:link
# Content-Type: application/json

```


##  API Reference (JSON Format)

Below is the API reference in JSON format. You can load this into tools like Postman, Swagger, or any OpenAPI-compatible viewer.

```json
{
  "messages": [
    "You're doing great!",
    "Keep going, you're amazing!",
    "This is a test message."
  ]
}
```