import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`API running on http://localhost:${port}`));

connectDB().catch((err) => {
  console.warn("MongoDB not connected:", err.message);
});
