import express from "express";
import axios from "axios";
import client from "./client.js";


const app = express();
const PORT = 3000;

// Create Redis client


client.on("error", (err) => console.error("Redis Client Error:", err));





app.get("/", async (req, res) => {
  try {
    // 1️⃣ Check cache
    const cacheValue = await client.get("todos");

    if (cacheValue) {
      console.log("✅ Cache hit");
      return res.json(JSON.parse(cacheValue));
    }

    console.log("⚙️ Cache miss, fetching from API...");
    // 2️⃣ Fetch from API
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/todos");

    // 3️⃣ Store in Redis
    await client.set("todos", JSON.stringify(data));
    await client.expire("todos", 30); // expires in 30 seconds

    // 4️⃣ Return response
    return res.json(data);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
