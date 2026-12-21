<<<<<<< HEAD
// server.js
=======
import express from "express";
import akunRoutes from "./routes/akunRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    message: "API Akun Berhasil Berjalan",
  });
});

app.use("/akun", akunRoutes);
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
>>>>>>> origin/main
