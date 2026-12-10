import express from "express";
import path from "node:path";
import indexRouter from "./routes/indexRouter.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, "public")));

app.use("/", indexRouter);

app.use((req, res) => {
  res.status(404).send("Không tìm thấy trang");
});

app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).send(statusCode === 500 ? "Lỗi máy chủ" : err.message);
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
