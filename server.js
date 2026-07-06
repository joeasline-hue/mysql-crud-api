import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

console.log("THIS IS MY SERVER");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});