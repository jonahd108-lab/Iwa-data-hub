import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("IWA Backend is running");
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Backend working" });
});
app.post("/api/buy-data",(req,res)=>{
res.json({ok:true,message:"Order received"});
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});